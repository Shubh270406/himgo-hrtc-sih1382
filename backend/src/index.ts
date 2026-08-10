import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import * as functions from 'firebase-functions';


import busesRouter from './routes/buses';
import routesRouter from './routes/routes';
import stopsRouter from './routes/stops';
import driverRouter from './routes/driver';
import analyticsRouter from './routes/analytics';
import demoRouter from './routes/demo';
import { gpsSimulator } from './services/gpsSimulator';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';


// Middleware
app.use(cors({
  origin: CORS_ORIGIN === '*' ? '*' : [CORS_ORIGIN, 'https://himgo-hrtc-sih1382.web.app', 'https://himgo-hrtc-sih1382.firebaseapp.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));
app.use(express.json());

// HTTP Server & Socket.IO
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: CORS_ORIGIN === '*' ? '*' : [CORS_ORIGIN, 'https://himgo-hrtc-sih1382.web.app', 'https://himgo-hrtc-sih1382.firebaseapp.com'],
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Initialize Socket.IO connection handler
io.on('connection', (socket) => {
  console.log(`[Socket.IO] Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
  });
});

// Start GPS Simulator with Socket.IO instance
gpsSimulator.init(io);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'HimGo HRTC Bus Tracking System',
    timestamp: new Date().toISOString(),
  });
});

// Root landing endpoint
app.get('/', (_req, res) => {
  res.json({
    name: 'HimGo HRTC Smart Transit Backend API',
    status: 'ONLINE',
    health: '/api/health',
    buses: '/api/buses',
    routes: '/api/routes',
  });
});

// API Routes
app.use('/api/buses', busesRouter);
app.use('/api/routes', routesRouter);
app.use('/api/stops', stopsRouter);
app.use('/api/driver', driverRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/demo', demoRouter);

// Global Error Handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Error]', err);
  res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🚀 HimGo HRTC Backend Server running on port ${PORT}`);
  console.log(`📡 Socket.IO Real-Time GPS Stream Active`);
  console.log(`====================================================`);
});

// Export Express App as a Firebase Cloud Function Endpoint
export const api = functions.https.onRequest(app);


