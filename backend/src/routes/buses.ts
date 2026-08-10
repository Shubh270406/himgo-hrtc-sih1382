import { Router, Request, Response } from 'express';
import { store } from '../data/store';

const router = Router();

// GET /api/buses - List all buses or filter by search query
router.get('/', (req: Request, res: Response) => {
  const query = (req.query.q as string) || '';
  if (query) {
    const results = store.searchBuses(query);
    return res.json({ success: true, data: results });
  }
  return res.json({ success: true, data: store.getAllBuses() });
});

// GET /api/buses/:id - Get single bus details with driver & conductor info
router.get('/:id', (req: Request, res: Response) => {
  const bus = store.getBusById(req.params.id);
  if (!bus) {
    return res.status(404).json({ success: false, error: 'Bus not found' });
  }
  return res.json({ success: true, data: bus });
});

// POST /api/buses - Add/Register new bus (Admin flow)
router.post('/', (req: Request, res: Response) => {
  const { registrationNumber, busNumber, serviceType, routeId, fuelType, emissionStandard, capacity } = req.body;

  if (!registrationNumber || !busNumber || !routeId) {
    return res.status(400).json({ success: false, error: 'Missing required bus details' });
  }

  const route = store.getRouteById(routeId);

  const newBus = store.createBus({
    id: `bus-${Date.now()}`,
    registrationNumber,
    busNumber,
    serviceType: serviceType || 'Ordinary',
    routeId,
    routeName: route ? route.name : 'Custom Route',
    fuelType: fuelType || 'Diesel',
    emissionStandard: emissionStandard || 'BS-VI',
    capacity: capacity || 40,
    currentLat: route ? route.coordinates[0].lat : 31.1048,
    currentLng: route ? route.coordinates[0].lng : 77.1734,
    speedKmH: 30,
    heading: 0,
    lastUpdated: new Date().toISOString(),
    status: 'ON_TIME',
    currentStepIndex: 0,
  });

  return res.status(201).json({ success: true, data: newBus });
});

export default router;
