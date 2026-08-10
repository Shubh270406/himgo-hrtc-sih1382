# HimGo REST & Socket.IO API Specification

## 1. REST Endpoints

### Buses
- `GET /api/buses` — List all buses or filter using `?q=query`
- `GET /api/buses/:id` — Get single bus details with driver & conductor info
- `POST /api/buses` — Register new bus record

### Routes & Stops
- `GET /api/routes` — List all 10 HRTC routes
- `GET /api/routes/:id` — Get route polylines, stops, and active buses
- `GET /api/stops` — List all bus stops
- `GET /api/stops/:stopName/arrivals` — Get upcoming buses at a stop

### Driver OTP
- `POST /api/driver/send-otp` — Send OTP to registered mobile number
- `POST /api/driver/verify-otp` — Verify OTP (returns Driver & Bus)
- `POST /api/driver/trip/start` — Start driver duty
- `POST /api/driver/trip/end` — End driver duty
- `POST /api/driver/location-ping` — Receive GPS coordinates from PWA

### Analytics & Demo
- `GET /api/analytics/sustainability` — Get clean fuel % & CO2 savings
- `GET /api/analytics/fleet-status` — Fleet status & alerts
- `POST /api/demo/simulation/control` — Play/Pause & Speed multiplier
- `POST /api/demo/inject-event` — Inject Landslide or GPS Outage event

## 2. Socket.IO Events

### Client Listeners
- `busLocationUpdated` — Emitted every 3s containing:
  ```json
  {
    "busId": "bus-1",
    "busNumber": "HRTC 101",
    "lat": 31.1120,
    "lng": 77.1650,
    "speedKmH": 38,
    "heading": 320,
    "status": "ON_TIME",
    "nextStopName": "Shoghi",
    "etaMinutes": 8
  }
  ```
