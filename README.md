# HimGo — Smart Transit | Real-Time Vehicle Tracking System

**SIH ID:** SIH1382  
**Problem Statement:** Real-Time Vehicle Tracking System for Public Buses  
**Problem Owner:** Government of Himachal Pradesh (Himachal Road Transport Corporation — HRTC)  
**Technology Bucket:** Smart Vehicles | **Category:** Software  

---

## 🌟 Overview

**HimGo** is a statewide, mobile-first, search-driven real-time bus tracking system engineered specifically for Himachal Pradesh's mountainous transit network (~3,300+ HRTC buses across 3,700+ hill routes). It addresses critical gaps in conventional tracking apps by providing:
1. **Live GPS Tracking & Terrain-Aware ETA**: WebSocket-based real-time updates snapped to road polylines with mountain elevation and gradient speed adjustments.
2. **Driver & Conductor Identity / Accountability**: Phone number + OTP authentication for drivers, tap-to-call driver & conductor contact cards.
3. **Sustainability Transparency**: First-class clean-fuel badges (`⚡ Electric Him Tarang`, `🌱 Clean CNG`, `⛽ Diesel`) and Bharat Stage emission ratings (`Zero-Emission EV`, `BS-VI`, `BS-IV`).
4. **Hill-Terrain Offline Resilience**: Graceful fallback to *"Last Known Location + Timestamp"* during mountain tunnel and valley network dead zones.
5. **Zero-Login Passenger Access**: Instant search and tracking without requiring account registration.
6. **Bilingual Support**: One-tap toggle between English and Hindi (`हिन्दी`).

---

## 🏗️ Architecture & Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, Leaflet / React-Leaflet, Web PWA.
- **Backend**: Node.js, Express, TypeScript, Socket.IO real-time stream engine.
- **Data Layer**: Thread-safe in-memory repository with real HP geospatial coordinate arrays (Shimla, Manali, Dharamshala, Mandi, Solan, Kangra, Kullu, Una, Chandigarh).

```
New folder/
├── backend/
│   ├── src/
│   │   ├── index.ts                      # Express + Socket.IO Server
│   │   ├── types/index.ts                # Bus, Route, Driver, Conductor, Alert models
│   │   ├── data/
│   │   │   ├── hpCoordinates.ts          # 10 HP route coordinate arrays
│   │   │   ├── seed.ts                   # 15+ HRTC buses, 10 routes, 15 drivers, 8 conductors
│   │   │   └── store.ts                  # Data store
│   │   ├── services/
│   │   │   ├── etaEngine.ts              # Terrain-aware Haversine ETA engine
│   │   │   ├── gpsSimulator.ts           # WebSocket real-time GPS stream (3s tick)
│   │   │   └── sustainabilityService.ts  # Clean fuel & CO2 savings calculator
│   │   └── routes/ (buses, routes, stops, driver, analytics, demo)
├── frontend/
│   ├── src/
│   │   ├── components/ (Navbar, FuelBadge, EmissionBadge, LiveMap, BusCard, RouteTimeline)
│   │   ├── pages/ (HomeSearch, LiveMapPage, DriverPortal, AdminDashboard)
│   │   ├── utils/i18n.ts                 # English & Hindi translation dictionary
│   │   └── context/ (LanguageContext, SocketContext)
```

---

## ⚡ Quick Start & Local Execution

### 1. Install Dependencies
```bash
# Install root, backend, and frontend packages
npm run install:all
```

### 2. Run Backend API & Socket.IO Server (Port 3001)
```bash
npm run dev:backend
```

### 3. Run Frontend React Web App (Port 3000)
```bash
npm run dev:frontend
```

Open your browser at **`http://localhost:3000`**.

---

## 🔑 Demo Credentials

| Role | Access URL | Credentials |
|---|---|---|
| **Passenger** | `http://localhost:3000` | No login required |
| **Driver OTP Portal** | `http://localhost:3000/driver` | Mobile: `9816012345` \| OTP: `1234` |
| **Admin Fleet Monitor** | `http://localhost:3000/admin` | Direct Access |

---

## 🎯 Key SIH Judging Demo Steps

1. **Passenger Search**: Search `Shimla`, `Manali`, or `HRTC 101` -> Select bus card.
2. **Live Map & Bus Card**: Observe moving green bus icon on Leaflet map, Driver Name, Conductor Name, Tap-to-Call buttons, `BS-VI` / `⚡ Electric` badges, and live ETA countdown.
3. **Route Timeline**: Expand "View Full Stop Timeline" to see vertical stop sequence with `NEXT STOP` animation.
4. **Bilingual Switcher**: Tap `हिन्दी` button -> verify instant Hindi UI translation.
5. **Driver OTP Duty**: Navigate to `/driver` -> enter `9816012345` -> OTP `1234` -> Start Duty.
6. **Admin Simulation Controls**: Navigate to `/admin` -> test Play/Pause, 2x/5x Speed, and inject "Landslide Delay" (+25m) or "Mountain GPS Outage".
