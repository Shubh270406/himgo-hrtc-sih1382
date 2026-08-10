import { Router, Request, Response } from 'express';
import { store } from '../data/store';
import { calculateSustainabilityMetrics } from '../services/sustainabilityService';

const router = Router();

// GET /api/analytics/sustainability
router.get('/sustainability', (_req: Request, res: Response) => {
  const metrics = calculateSustainabilityMetrics();
  return res.json({ success: true, data: metrics });
});

// GET /api/analytics/fleet-status
router.get('/fleet-status', (_req: Request, res: Response) => {
  const buses = store.getAllBuses();
  const alerts = store.getAllAlerts();

  const total = buses.length;
  const onTime = buses.filter((b) => b.status === 'ON_TIME').length;
  const delayed = buses.filter((b) => b.status === 'DELAYED').length;
  const offline = buses.filter((b) => b.status === 'OFFLINE' || b.status === 'OUT_OF_SERVICE').length;

  return res.json({
    success: true,
    data: {
      total,
      onTime,
      delayed,
      offline,
      onTimePercentage: Math.round((onTime / (total || 1)) * 100),
      activeAlertsCount: alerts.filter((a) => !a.resolved).length,
      alerts,
    },
  });
});

export default router;
