/**
 * Free Open-Source Mapping Stack Services
 * Base Maps: OpenStreetMap / CartoDB Voyager
 * Routing Engine: OSRM (Open Source Routing Machine)
 * Geocoding Engine: Nominatim (OpenStreetMap Geocoder)
 */

export interface OsrmRouteResult {
  coordinates: [number, number][]; // [lat, lng]
  distanceKm: number;
  durationMinutes: number;
}

export interface NominatimPlace {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

/**
 * Fetch real driving route geometry and travel time using OSRM
 */
export async function fetchOsrmRoute(
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number
): Promise<OsrmRouteResult | null> {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${startLng},${startLat};${endLng},${endLat}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const coords: [number, number][] = route.geometry.coordinates.map(
        (c: [number, number]) => [c[1], c[0]] // convert [lng, lat] -> [lat, lng]
      );
      const distanceKm = +(route.distance / 1000).toFixed(1);
      const durationMinutes = Math.round(route.duration / 60);

      return {
        coordinates: coords,
        distanceKm,
        durationMinutes,
      };
    }
    return null;
  } catch (err) {
    console.warn('OSRM routing fetch fallback:', err);
    return null;
  }
}

/**
 * Search locations using OpenStreetMap Nominatim Geocoder
 */
export async function searchNominatimLocation(
  query: string
): Promise<NominatimPlace[]> {
  if (!query || query.trim().length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      query + ' Himachal Pradesh India'
    )}&limit=5`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'HimGo-HRTC-Transport-Portal/1.0',
      },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Nominatim geocoding fetch fallback:', err);
    return [];
  }
}
