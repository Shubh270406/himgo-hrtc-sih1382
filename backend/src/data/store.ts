import { Bus, Route, Driver, Conductor, Alert, LocationPing } from '../types';
import { SEED_BUSES, SEED_ROUTES, SEED_DRIVERS, SEED_CONDUCTORS, SEED_ALERTS } from './seed';

class DataStore {
  private buses: Map<string, Bus> = new Map();
  private routes: Map<string, Route> = new Map();
  private drivers: Map<string, Driver> = new Map();
  private conductors: Map<string, Conductor> = new Map();
  private alerts: Alert[] = [];
  private pings: Map<string, LocationPing[]> = new Map();

  constructor() {
    this.init();
  }

  private init() {
    SEED_ROUTES.forEach((r) => this.routes.set(r.id, r));
    SEED_DRIVERS.forEach((d) => this.drivers.set(d.id, d));
    SEED_CONDUCTORS.forEach((c) => this.conductors.set(c.id, c));
    SEED_BUSES.forEach((b) => this.buses.set(b.id, b));
    this.alerts = [...SEED_ALERTS];
  }

  public getAllBuses(): Bus[] {
    return Array.from(this.buses.values());
  }

  public getBusById(id: string): Bus | undefined {
    return this.buses.get(id);
  }

  public updateBus(id: string, partial: Partial<Bus>): Bus | undefined {
    const bus = this.buses.get(id);
    if (!bus) return undefined;
    const updated = { ...bus, ...partial, lastUpdated: new Date().toISOString() };
    this.buses.set(id, updated);
    return updated;
  }

  public createBus(bus: Bus): Bus {
    this.buses.set(bus.id, bus);
    return bus;
  }

  public getAllRoutes(): Route[] {
    return Array.from(this.routes.values());
  }

  public getRouteById(id: string): Route | undefined {
    return this.routes.get(id);
  }

  public getDriverByPhone(phone: string): Driver | undefined {
    return Array.from(this.drivers.values()).find((d) => d.phone === phone);
  }

  public getDriverById(id: string): Driver | undefined {
    return this.drivers.get(id);
  }

  public getConductorById(id: string): Conductor | undefined {
    return this.conductors.get(id);
  }

  public getAllAlerts(): Alert[] {
    return this.alerts;
  }

  public addAlert(alert: Alert): Alert {
    this.alerts.unshift(alert);
    return alert;
  }

  public recordPing(ping: LocationPing) {
    const list = this.pings.get(ping.busId) || [];
    list.push(ping);
    if (list.length > 50) list.shift(); // keep last 50 pings
    this.pings.set(ping.busId, list);
  }

  public searchBuses(query: string): Bus[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAllBuses();

    return Array.from(this.buses.values()).filter((b) => {
      return (
        b.busNumber.toLowerCase().includes(q) ||
        b.registrationNumber.toLowerCase().includes(q) ||
        b.routeName.toLowerCase().includes(q) ||
        b.fuelType.toLowerCase().includes(q) ||
        b.emissionStandard.toLowerCase().includes(q) ||
        (b.driver && b.driver.name.toLowerCase().includes(q))
      );
    });
  }
}

export const store = new DataStore();
