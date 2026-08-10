import { Router, Request, Response } from 'express';
import { store } from '../data/store';

const router = Router();

// GET /api/stops - Get all unique stops across all routes
router.get('/', (_req: Request, res: Response) => {
  const routes = store.getAllRoutes();
  const allStops = routes.flatMap((r) => r.stops);
  const uniqueStopsMap = new Map();

  allStops.forEach((stop) => {
    if (!uniqueStopsMap.has(stop.name)) {
      uniqueStopsMap.set(stop.name, stop);
    }
  });

  return res.json({ success: true, data: Array.from(uniqueStopsMap.values()) });
});

// GET /api/stops/:stopName/arrivals - Get next upcoming buses at a stop
router.get('/:stopName/arrivals', (req: Request, res: Response) => {
  const stopName = decodeURIComponent(req.params.stopName).toLowerCase();
  const buses = store.getAllBuses();

  const matchingBuses = buses.filter(
    (b) => b.nextStopName && b.nextStopName.toLowerCase().includes(stopName)
  );

  return res.json({ success: true, data: matchingBuses });
});

export default router;
