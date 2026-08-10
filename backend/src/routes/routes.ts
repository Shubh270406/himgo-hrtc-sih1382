import { Router, Request, Response } from 'express';
import { store } from '../data/store';

const router = Router();

// GET /api/routes - List all routes
router.get('/', (_req: Request, res: Response) => {
  return res.json({ success: true, data: store.getAllRoutes() });
});

// GET /api/routes/:id - Get specific route details and stops
router.get('/:id', (req: Request, res: Response) => {
  const route = store.getRouteById(req.params.id);
  if (!route) {
    return res.status(404).json({ success: false, error: 'Route not found' });
  }

  // Get active buses running on this route
  const activeBuses = store.getAllBuses().filter((b) => b.routeId === route.id);

  return res.json({
    success: true,
    data: {
      ...route,
      activeBuses,
    },
  });
});

export default router;
