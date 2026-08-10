export type FuelType = 'Electric' | 'CNG' | 'Diesel';
export type EmissionStandard = 'Zero-Emission EV' | 'BS-VI' | 'BS-IV' | 'BS-III';
export type BusStatus = 'ON_TIME' | 'DELAYED' | 'OFFLINE' | 'OUT_OF_SERVICE';

export interface Driver {
  id: string;
  name: string;
  phone: string;
  assignedBusId?: string;
  photoUrl?: string;
}

export interface Conductor {
  id: string;
  name: string;
  phone: string;
  assignedBusId?: string;
}

export interface Stop {
  id: string;
  name: string;
  nameHindi: string;
  lat: number;
  lng: number;
  sequence: number;
}

export interface Coordinate {
  lat: number;
  lng: number;
}

export interface Route {
  id: string;
  routeNumber: string;
  name: string;
  nameHindi: string;
  source: string;
  destination: string;
  distanceKm: number;
  stops: Stop[];
  coordinates: Coordinate[];
}

export interface Bus {
  id: string;
  registrationNumber: string;
  busNumber: string;
  serviceType: 'Him Tarang (EV)' | 'Him Mani (EV)' | 'Himsuta (Volvo)' | 'Himgaurav' | 'Ordinary';
  routeId: string;
  routeName: string;
  fuelType: FuelType;
  emissionStandard: EmissionStandard;
  capacity: number;
  currentLat: number;
  currentLng: number;
  speedKmH: number;
  heading: number;
  lastUpdated: string;
  status: BusStatus;
  driver?: Driver;
  conductor?: Conductor;
  nextStopId?: string;
  nextStopName?: string;
  etaMinutes?: number;
  currentStepIndex: number;
}

export interface LocationPing {
  busId: string;
  lat: number;
  lng: number;
  speedKmH: number;
  timestamp: string;
}

export interface ETAPrediction {
  busId: string;
  stopId: string;
  stopName: string;
  etaMinutes: number;
  distanceKm: number;
  confidenceScore: 'HIGH' | 'MEDIUM' | 'LOW_SIGNAL';
}

export interface Alert {
  id: string;
  busId: string;
  registrationNumber: string;
  routeId: string;
  type: 'DELAY' | 'GPS_DEAD_ZONE' | 'ROUTE_DEVIATION' | 'LANDSLIDE_ALERT';
  message: string;
  messageHindi: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  timestamp: string;
  resolved: boolean;
}

export interface SustainabilityMetrics {
  totalBuses: number;
  electricBuses: number;
  cngBuses: number;
  dieselBuses: number;
  bs6Buses: number;
  bs4Buses: number;
  cleanFuelPercentage: number;
  co2SavedTonsPerYear: number;
  depotBreakdown: {
    depotName: string;
    total: number;
    electric: number;
    cng: number;
    diesel: number;
  }[];
}
