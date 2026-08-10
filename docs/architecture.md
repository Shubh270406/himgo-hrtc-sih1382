# HimGo System Architecture & Technical Design

## 1. System Overview
HimGo is designed as a modular monolith optimized for government public transit requirements in mountainous terrain. The system handles continuous high-frequency GPS ingestion, terrain-aware ETA computation, bi-directional WebSocket client updates, and admin sustainability reporting.

## 2. Ingestion & Real-Time Pipeline
```
[Driver PWA / Hardware GPS] 
       │
       ▼ (HTTP / WebSockets)
[Express API / Socket.IO Server] 
       │
       ├──> [GPS Stream Processor] ──> [Terrain-Aware ETA Engine]
       │                                     │
       ├──> [Data Store Cache] <─────────────┘
       │
       ▼ (Socket.IO Broadcast)
[Passenger Live Maps & Admin Fleet Monitors]
```

## 3. Terrain-Aware ETA Engine Methodology
Straight-line distance divided by speed produces inaccurate results in hill states where hairpin bends and gradient elevation drop speeds to 25-35 km/h.
The HimGo ETA engine:
1. Snaps bus coordinates to pre-computed highway polylines.
2. Sums polyline segment distances to the target stop.
3. Applies terrain speed factors (32 km/h baseline, 25 km/h EV city speed, 25% reduction during heavy traffic/landslide alerts).
4. Adds inter-stop dwell buffer times.

## 4. Network Dead-Zone Resilience
When cellular coverage drops in mountain tunnels (e.g. Aut Tunnel):
- Bus status switches to `OFFLINE`.
- UI displays *"Last Known Location + Timestamp"* with a warning badge.
- When signal restores, pings resume seamlessly without freezing client maps.
