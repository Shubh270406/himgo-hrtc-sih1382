import { Server as SocketIOServer } from 'socket.io';
import { store } from '../data/store';
import { computeTerrainAwareETA } from './etaEngine';

class GPSSimulator {
  private io: SocketIOServer | null = null;
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning: boolean = true;
  private speedMultiplier: number = 1;

  public init(io: SocketIOServer) {
    this.io = io;
    this.startSimulation();
  }

  public startSimulation() {
    if (this.intervalId) clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      if (!this.isRunning) return;
      this.tick();
    }, 3000 / this.speedMultiplier);
  }

  public setSpeedMultiplier(multiplier: number) {
    this.speedMultiplier = multiplier;
    this.startSimulation();
  }

  public setPauseState(paused: boolean) {
    this.isRunning = !paused;
  }

  private tick() {
    const buses = store.getAllBuses();

    buses.forEach((bus) => {
      // Skip offline or stopped buses
      if (bus.status === 'OFFLINE' || bus.status === 'OUT_OF_SERVICE') return;

      const route = store.getRouteById(bus.routeId);
      if (!route || !route.coordinates || route.coordinates.length === 0) return;

      // Advance step index along coordinates
      let nextStepIndex = bus.currentStepIndex + 1;

      // Loop back if reaching end of route
      if (nextStepIndex >= route.coordinates.length) {
        nextStepIndex = 0;
      }

      const nextCoord = route.coordinates[nextStepIndex];
      const prevCoord = route.coordinates[bus.currentStepIndex] || nextCoord;

      // Calculate heading
      const heading = this.calculateHeading(prevCoord.lat, prevCoord.lng, nextCoord.lat, nextCoord.lng);

      // Determine next stop along sequence
      const nextStop = route.stops.find((s) => s.sequence > (bus.currentStepIndex % route.stops.length)) || route.stops[0];

      // Compute terrain aware ETA
      const isDelayed = bus.status === 'DELAYED';
      const eta = computeTerrainAwareETA(
        { lat: nextCoord.lat, lng: nextCoord.lng },
        nextStepIndex,
        bus.speedKmH,
        route,
        nextStop,
        isDelayed
      );

      // Update bus state in store
      const updatedBus = store.updateBus(bus.id, {
        currentLat: nextCoord.lat,
        currentLng: nextCoord.lng,
        currentStepIndex: nextStepIndex,
        heading,
        nextStopId: nextStop.id,
        nextStopName: nextStop.name,
        etaMinutes: eta.etaMinutes,
      });

      if (updatedBus && this.io) {
        // Broadcast location ping to WebSocket clients
        this.io.emit('busLocationUpdated', {
          busId: updatedBus.id,
          registrationNumber: updatedBus.registrationNumber,
          busNumber: updatedBus.busNumber,
          routeId: updatedBus.routeId,
          lat: updatedBus.currentLat,
          lng: updatedBus.currentLng,
          speedKmH: updatedBus.speedKmH,
          heading: updatedBus.heading,
          status: updatedBus.status,
          fuelType: updatedBus.fuelType,
          emissionStandard: updatedBus.emissionStandard,
          nextStopName: updatedBus.nextStopName,
          etaMinutes: updatedBus.etaMinutes,
          lastUpdated: updatedBus.lastUpdated,
        });

        // Record ping history
        store.recordPing({
          busId: updatedBus.id,
          lat: updatedBus.currentLat,
          lng: updatedBus.currentLng,
          speedKmH: updatedBus.speedKmH,
          timestamp: updatedBus.lastUpdated,
        });
      }
    });
  }

  private calculateHeading(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const y = Math.sin(dLon) * Math.cos(lat2 * (Math.PI / 180));
    const x =
      Math.cos(lat1 * (Math.PI / 180)) * Math.sin(lat2 * (Math.PI / 180)) -
      Math.sin(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.cos(dLon);
    const brng = (Math.atan2(y, x) * (180 / Math.PI) + 360) % 360;
    return Math.round(brng);
  }
}

export const gpsSimulator = new GPSSimulator();
