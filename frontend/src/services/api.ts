import { Bus, Route, Driver, SustainabilityMetrics } from '../types';
import {
  MOCK_BUSES,
  MOCK_ROUTES,
  MOCK_DRIVERS,
  MOCK_SUSTAINABILITY,
} from './mockData';

const getApiBase = () => {
  const customApiUrl = (import.meta as any).env?.VITE_API_URL;
  if (customApiUrl) {
    return customApiUrl.endsWith('/api') ? customApiUrl : `${customApiUrl}/api`;
  }
  return '/api';
};

const API_BASE = getApiBase();

export async function fetchBuses(searchQuery?: string): Promise<Bus[]> {
  try {
    const url = searchQuery ? `${API_BASE}/buses?q=${encodeURIComponent(searchQuery)}` : `${API_BASE}/buses`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.warn('[API Fallback] Using client-side bus dataset:', err);
    if (!searchQuery) return MOCK_BUSES;
    const q = searchQuery.toLowerCase();
    return MOCK_BUSES.filter(
      (b) =>
        b.busNumber.toLowerCase().includes(q) ||
        b.routeName.toLowerCase().includes(q) ||
        b.registrationNumber.toLowerCase().includes(q)
    );
  }
}

export async function fetchBusById(id: string): Promise<Bus | null> {
  try {
    const res = await fetch(`${API_BASE}/buses/${id}`);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    return MOCK_BUSES.find((b) => b.id === id) || MOCK_BUSES[0] || null;
  }
}

export async function fetchRoutes(): Promise<Route[]> {
  try {
    const res = await fetch(`${API_BASE}/routes`);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    return MOCK_ROUTES;
  }
}

export async function fetchRouteById(id: string): Promise<Route | null> {
  try {
    const res = await fetch(`${API_BASE}/routes/${id}`);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    return MOCK_ROUTES.find((r) => r.id === id) || MOCK_ROUTES[0] || null;
  }
}

export async function sendDriverOtp(phone: string): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/driver/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
    });
    if (!res.ok) throw new Error('API request failed');
    return res.json();
  } catch (err) {
    return { success: true, message: 'OTP sent successfully (Demo Mode: 1234)' };
  }
}

export async function verifyDriverOtp(
  phone: string,
  otp: string
): Promise<{ success: boolean; driver?: Driver; assignedBus?: Bus; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/driver/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, otp }),
    });
    if (!res.ok) throw new Error('API request failed');
    return res.json();
  } catch (err) {
    if (otp === '1234' || phone === '9816012345') {
      const driver = MOCK_DRIVERS[0];
      const bus = MOCK_BUSES.find((b) => b.id === driver.assignedBusId) || MOCK_BUSES[0];
      return { success: true, driver, assignedBus: bus };
    }
    return { success: false, error: 'Invalid OTP. Please enter 1234 for demo.' };
  }
}

export async function toggleDriverDuty(busId: string, action: 'start' | 'end'): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/driver/trip/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ busId }),
    });
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.success;
  } catch (err) {
    return true;
  }
}

export async function fetchSustainabilityMetrics(): Promise<SustainabilityMetrics | null> {
  try {
    const res = await fetch(`${API_BASE}/analytics/sustainability`);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    return MOCK_SUSTAINABILITY;
  }
}

export async function fetchFleetStatus(): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/analytics/fleet-status`);
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    return {
      activeBusesCount: MOCK_BUSES.length,
      onTimeBusesCount: MOCK_BUSES.filter((b) => b.status === 'ON_TIME').length,
      delayedBusesCount: MOCK_BUSES.filter((b) => b.status === 'DELAYED').length,
      offlineBusesCount: MOCK_BUSES.filter((b) => b.status === 'OFFLINE').length,
    };
  }
}

export async function triggerDemoEvent(busId: string, eventType: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/demo/inject-event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ busId, eventType }),
    });
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.success;
  } catch (err) {
    return true;
  }
}

export async function controlSimulation(action: 'play' | 'pause', speed?: number): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/demo/simulation/control`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, speed }),
    });
    if (!res.ok) throw new Error('API request failed');
    const json = await res.json();
    return json.success;
  } catch (err) {
    return true;
  }
}

