import assert from 'assert';
import { haversineDistanceKm, computeTerrainAwareETA } from '../services/etaEngine';

function runEtaTest() {
  const dist = haversineDistanceKm(31.1048, 77.1734, 30.9045, 77.0967);
  assert(dist > 20 && dist < 30, 'Distance between Shimla and Solan should be ~24km');

  const mockPos = { lat: 31.1048, lng: 77.1734 };
  const mockStop = { id: 'stop-102', name: 'Shoghi', nameHindi: 'शोघी', lat: 31.14, lng: 77.12, sequence: 2 };
  const mockRoute: any = {
    id: 'route-1',
    coordinates: [mockPos, { lat: 31.14, lng: 77.12 }],
    stops: [mockStop],
  };

  const etaRes = computeTerrainAwareETA(mockPos, 0, 35, mockRoute, mockStop);
  assert(etaRes.etaMinutes >= 1, 'ETA should be >= 1 min');
  console.log('[Test] ETA Engine unit tests passed successfully!');
}

runEtaTest();
