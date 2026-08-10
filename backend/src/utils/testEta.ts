import { haversineDistanceKm, computeTerrainAwareETA } from '../services/etaEngine';

export function runEtaSmokeTest() {
  console.log('--- Running ETA Engine Smoke Test ---');

  const shimlaLat = 31.1048;
  const shimlaLng = 77.1734;
  const solanLat = 30.9045;
  const solanLng = 77.0967;

  const dist = haversineDistanceKm(shimlaLat, shimlaLng, solanLat, solanLng);
  console.log(`Shimla to Solan Haversine Distance: ${dist.toFixed(2)} km`);

  const mockPos = { lat: 31.1048, lng: 77.1734 };
  const mockStop = { id: 'stop-102', name: 'Shoghi', nameHindi: 'शोघी', lat: 31.14, lng: 77.12, sequence: 2 };
  const mockRoute: any = {
    id: 'route-1',
    coordinates: [mockPos, { lat: 31.14, lng: 77.12 }],
    stops: [mockStop],
  };

  const etaRes = computeTerrainAwareETA(mockPos, 0, 35, mockRoute, mockStop);
  console.log(`Computed ETA: ${etaRes.etaMinutes} min, Remaining Distance: ${etaRes.remainingDistanceKm} km`);
  console.log('--- ETA Smoke Test Passed ---');
}
