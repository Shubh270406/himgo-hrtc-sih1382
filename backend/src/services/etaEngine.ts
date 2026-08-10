import { Coordinate, Route, Stop } from '../types';

/**
 * Calculates Haversine distance in kilometers between two lat/lng coordinates
 */
export function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Calculates remaining distance along a route polyline from current position to a target stop.
 */
export function calculateRemainingDistanceKm(
  currentPos: Coordinate,
  currentStepIndex: number,
  route: Route,
  targetStop: Stop
): number {
  if (!route.coordinates || route.coordinates.length === 0) {
    return haversineDistanceKm(currentPos.lat, currentPos.lng, targetStop.lat, targetStop.lng);
  }

  // 1. Distance from current location to current route node
  let totalKm = haversineDistanceKm(
    currentPos.lat,
    currentPos.lng,
    route.coordinates[currentStepIndex]?.lat || targetStop.lat,
    route.coordinates[currentStepIndex]?.lng || targetStop.lng
  );

  // 2. Sum polyline segments up to target stop position
  for (let i = currentStepIndex; i < route.coordinates.length - 1; i++) {
    const p1 = route.coordinates[i];
    const p2 = route.coordinates[i + 1];
    const segDist = haversineDistanceKm(p1.lat, p1.lng, p2.lat, p2.lng);
    totalKm += segDist;

    // Check if target stop is close to p2
    const distToStop = haversineDistanceKm(p2.lat, p2.lng, targetStop.lat, targetStop.lng);
    if (distToStop < 1.0) {
      break;
    }
  }

  return Math.round(totalKm * 10) / 10;
}

/**
 * Computes ETA in minutes for a bus given current position, route, and target stop.
 * Hill-terrain adjustment factor accounts for winding roads and elevation.
 */
export function computeTerrainAwareETA(
  currentPos: Coordinate,
  currentStepIndex: number,
  currentSpeedKmH: number,
  route: Route,
  targetStop: Stop,
  isDelayed: boolean = false
): { etaMinutes: number; remainingDistanceKm: number } {
  const remainingKm = calculateRemainingDistanceKm(currentPos, currentStepIndex, route, targetStop);

  // Default hill terrain average speed (32 km/h) if bus is temporarily stopped
  let effectiveSpeed = currentSpeedKmH > 10 ? currentSpeedKmH : 32;

  if (isDelayed) {
    effectiveSpeed *= 0.75; // 25% speed reduction for traffic/landslide congestion
  }

  // ETA in hours -> convert to minutes
  let minutes = Math.round((remainingKm / effectiveSpeed) * 60);

  // Add 1-2 mins per inter-stop dwell time
  minutes += 2;

  // Floor at minimum 1 minute if distance remains
  if (remainingKm > 0.1 && minutes < 1) {
    minutes = 1;
  }

  return {
    etaMinutes: minutes,
    remainingDistanceKm: remainingKm,
  };
}
