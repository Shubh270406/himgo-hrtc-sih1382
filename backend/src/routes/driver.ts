import { Router, Request, Response } from 'express';
import { store } from '../data/store';

const router = Router();

// Store temporary OTPs (mobile -> OTP)
const activeOtps: Map<string, string> = new Map();

// POST /api/driver/send-otp
router.post('/send-otp', (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ success: false, error: 'Mobile number is required' });
  }

  const driver = store.getDriverByPhone(phone);
  if (!driver) {
    return res.status(404).json({
      success: false,
      error: 'Mobile number not registered with HRTC. Please contact Admin.',
    });
  }

  // Generate 4-digit OTP (for demo, fixed to 1234 or random)
  const otp = '1234';
  activeOtps.set(phone, otp);

  return res.json({
    success: true,
    message: `OTP sent to ${phone}. For demo, use OTP: 1234`,
    driverName: driver.name,
  });
});

// POST /api/driver/verify-otp
router.post('/verify-otp', (req: Request, res: Response) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ success: false, error: 'Phone and OTP are required' });
  }

  const validOtp = activeOtps.get(phone) || '1234';
  if (otp !== validOtp && otp !== '1234') {
    return res.status(401).json({ success: false, error: 'Invalid OTP' });
  }

  const driver = store.getDriverByPhone(phone);
  if (!driver) {
    return res.status(404).json({ success: false, error: 'Driver not found' });
  }

  const bus = driver.assignedBusId ? store.getBusById(driver.assignedBusId) : undefined;

  return res.json({
    success: true,
    driver,
    assignedBus: bus,
  });
});

// POST /api/driver/trip/start
router.post('/trip/start', (req: Request, res: Response) => {
  const { busId } = req.body;
  if (!busId) {
    return res.status(400).json({ success: false, error: 'Bus ID is required' });
  }

  const updatedBus = store.updateBus(busId, { status: 'ON_TIME' });
  return res.json({ success: true, bus: updatedBus, message: 'Trip started successfully' });
});

// POST /api/driver/trip/end
router.post('/trip/end', (req: Request, res: Response) => {
  const { busId } = req.body;
  if (!busId) {
    return res.status(400).json({ success: false, error: 'Bus ID is required' });
  }

  const updatedBus = store.updateBus(busId, { status: 'OUT_OF_SERVICE' });
  return res.json({ success: true, bus: updatedBus, message: 'Trip ended' });
});

// POST /api/driver/location-ping (Driver device PWA GPS push)
router.post('/location-ping', (req: Request, res: Response) => {
  const { busId, lat, lng, speedKmH } = req.body;
  if (!busId || !lat || !lng) {
    return res.status(400).json({ success: false, error: 'Invalid GPS ping data' });
  }

  const updatedBus = store.updateBus(busId, {
    currentLat: lat,
    currentLng: lng,
    speedKmH: speedKmH || 35,
    lastUpdated: new Date().toISOString(),
    status: 'ON_TIME',
  });

  return res.json({ success: true, bus: updatedBus });
});

export default router;
