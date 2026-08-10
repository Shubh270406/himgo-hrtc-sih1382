import { Router, Request, Response } from 'express';
import { gpsSimulator } from '../services/gpsSimulator';
import { store } from '../data/store';

const router = Router();

// POST /api/demo/simulation/control - Play/Pause/Speed
router.post('/simulation/control', (req: Request, res: Response) => {
  const { action, speed } = req.body;

  if (action === 'pause') {
    gpsSimulator.setPauseState(true);
  } else if (action === 'play') {
    gpsSimulator.setPauseState(false);
  }

  if (speed) {
    gpsSimulator.setSpeedMultiplier(Number(speed));
  }

  return res.json({ success: true, message: `Simulation state updated: action=${action}, speed=${speed || 1}x` });
});

// POST /api/demo/inject-event - Inject landslide delay or dead zone
router.post('/inject-event', (req: Request, res: Response) => {
  const { busId, eventType } = req.body;

  if (!busId || !eventType) {
    return res.status(400).json({ success: false, error: 'busId and eventType are required' });
  }

  const bus = store.getBusById(busId);
  if (!bus) return res.status(404).json({ success: false, error: 'Bus not found' });

  if (eventType === 'LANDSLIDE_DELAY') {
    store.updateBus(busId, { status: 'DELAYED', etaMinutes: (bus.etaMinutes || 10) + 25 });
    store.addAlert({
      id: `alt-${Date.now()}`,
      busId,
      registrationNumber: bus.registrationNumber,
      routeId: bus.routeId,
      type: 'LANDSLIDE_ALERT',
      message: `Landslide blocked near Mandi valley stretch! ${bus.busNumber} delayed by +25 minutes.`,
      messageHindi: `मंडी घाटी के पास भूस्खलन से सड़क बंद! ${bus.busNumber} 25 मिनट देरी से चल रही है।`,
      severity: 'CRITICAL',
      timestamp: new Date().toISOString(),
      resolved: false,
    });
  } else if (eventType === 'GPS_OUTAGE') {
    store.updateBus(busId, { status: 'OFFLINE' });
    store.addAlert({
      id: `alt-${Date.now()}`,
      busId,
      registrationNumber: bus.registrationNumber,
      routeId: bus.routeId,
      type: 'GPS_DEAD_ZONE',
      message: `GPS signal lost in mountain tunnel pass for ${bus.busNumber}. Displaying last known location.`,
      messageHindi: `पहाड़ी सुरंग मार्ग में ${bus.busNumber} का जीपीएस सिग्नल टूट गया। अंतिम ज्ञात स्थान दिखाया जा रहा है।`,
      severity: 'WARNING',
      timestamp: new Date().toISOString(),
      resolved: false,
    });
  }

  return res.json({ success: true, message: `Event ${eventType} injected for bus ${bus.busNumber}` });
});

export default router;
