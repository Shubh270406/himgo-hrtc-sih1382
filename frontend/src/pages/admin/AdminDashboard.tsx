import React, { useEffect, useState } from 'react';
import { fetchBuses, fetchSustainabilityMetrics, fetchFleetStatus, triggerDemoEvent, controlSimulation } from '../../services/api';
import { Bus, SustainabilityMetrics } from '../../types';
import { FuelBadge } from '../../components/common/FuelBadge';
import { EmissionBadge } from '../../components/common/EmissionBadge';
import { LiveMap } from '../../components/map/LiveMap';
import { useLanguage } from '../../context/LanguageContext';
import { Shield, Zap, Leaf, AlertTriangle, Play, Pause, FastForward, Activity, CheckCircle2, Phone, Bus as BusIcon } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();

  const [buses, setBuses] = useState<Bus[]>([]);
  const [metrics, setMetrics] = useState<SustainabilityMetrics | null>(null);
  const [fleetStatus, setFleetStatus] = useState<any>(null);
  const [selectedBusId, setSelectedBusId] = useState<string>('bus-4');
  const [eventMessage, setEventMessage] = useState<string>('');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const bData = await fetchBuses();
      const mData = await fetchSustainabilityMetrics();
      const fData = await fetchFleetStatus();
      setBuses(bData);
      setMetrics(mData);
      setFleetStatus(fData);
    } catch (err) {
      console.error('Failed to load admin metrics', err);
    }
  };

  const handleSimControl = async (action: 'play' | 'pause', speed?: number) => {
    await controlSimulation(action, speed);
    setEventMessage(`Simulation set to ${action} ${speed ? `at ${speed}x` : ''}`);
    loadAdminData();
  };

  const handleInjectEvent = async (eventType: string) => {
    if (!selectedBusId) return;
    await triggerDemoEvent(selectedBusId, eventType);
    setEventMessage(`Event ${eventType} injected for bus ${selectedBusId}`);
    loadAdminData();
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Official Transport Control Room Header */}
      <div className="govt-card p-6 bg-white border-l-4 border-blue-900 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-900" />
            <h1 className="text-2xl font-black text-slate-900">HRTC Transport Control Room</h1>
          </div>
          <p className="text-xs text-slate-600 font-medium mt-1">
            Government of Himachal Pradesh · State Fleet Monitoring & Sustainability Operations
          </p>
        </div>

        <span className="px-3 py-1 rounded bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          Official Monitoring System
        </span>
      </div>

      {/* Fleet KPI Cards: Clean Government White Design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {fleetStatus && (
          <>
            <div className="govt-card p-5 bg-white space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Active Fleet</span>
              <h3 className="text-2xl font-black text-blue-900">{fleetStatus.onTime} Buses</h3>
              <p className="text-xs text-emerald-700 font-bold">{fleetStatus.onTimePercentage}% On Route Rate</p>
            </div>

            <div className="govt-card p-5 bg-white space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Delayed Buses</span>
              <h3 className="text-2xl font-black text-orange-600">{fleetStatus.delayed} Buses</h3>
              <p className="text-xs text-slate-600">Requires Traffic Dispatch</p>
            </div>

            <div className="govt-card p-5 bg-white space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Offline / Dead Zone</span>
              <h3 className="text-2xl font-black text-red-600">{fleetStatus.offline} Buses</h3>
              <p className="text-xs text-slate-600">Tunnel / Mountain Pass Signal Loss</p>
            </div>
          </>
        )}

        {metrics && (
          <div className="govt-card p-5 bg-white space-y-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Electric & Clean Fleet</span>
            <h3 className="text-2xl font-black text-emerald-700">{metrics.electricBuses} EVs</h3>
            <p className="text-xs text-slate-600">{metrics.cleanFuelPercentage}% Clean Fuel Share ({metrics.co2SavedTonsPerYear}t CO2 Saved/Yr)</p>
          </div>
        )}
      </div>

      {/* Fleet Live Command Map */}
      <div className="govt-card p-4 bg-white space-y-3 shadow-sm">
        <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <BusIcon className="w-4 h-4 text-blue-900" />
          Statewide Fleet Live Map Monitor
        </h2>
        <div className="h-[450px]">
          <LiveMap buses={buses} />
        </div>
      </div>

      {/* Judge Demo Control Panel */}
      <div className="govt-card p-6 bg-white space-y-4 shadow-sm border-t-2 border-blue-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-900" />
            Judge Demo Simulation Control Center
          </h2>
          {eventMessage && (
            <span className="text-xs bg-blue-50 text-blue-900 px-3 py-1 rounded border border-blue-200 font-bold">
              {eventMessage}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
            <span className="font-bold text-slate-800 uppercase tracking-wider block">Simulation Rate & Playback</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleSimControl('play')}
                className="px-3.5 py-2 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Play className="w-3.5 h-3.5 fill-white" /> Resume Stream
              </button>
              <button
                onClick={() => handleSimControl('pause')}
                className="px-3.5 py-2 rounded bg-orange-600 hover:bg-orange-700 text-white font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Pause className="w-3.5 h-3.5 fill-white" /> Pause Stream
              </button>
              <button
                onClick={() => handleSimControl('play', 2)}
                className="px-3.5 py-2 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold"
              >
                2x Speed
              </button>
              <button
                onClick={() => handleSimControl('play', 5)}
                className="px-3.5 py-2 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold"
              >
                5x Speed
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
            <span className="font-bold text-slate-800 uppercase tracking-wider block">Inject Mountain Disruptions</span>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedBusId}
                onChange={(e) => setSelectedBusId(e.target.value)}
                className="px-3 py-2 rounded bg-white text-xs font-bold text-slate-800 border border-slate-300 outline-none"
              >
                {buses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.busNumber} ({b.registrationNumber})
                  </option>
                ))}
              </select>

              <button
                onClick={() => handleInjectEvent('LANDSLIDE_DELAY')}
                className="px-3 py-2 rounded bg-orange-600 hover:bg-orange-700 text-white font-bold flex items-center gap-1 shadow-sm"
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Landslide Delay (+25m)
              </button>
              <button
                onClick={() => handleInjectEvent('GPS_OUTAGE')}
                className="px-3 py-2 rounded bg-red-700 hover:bg-red-800 text-white font-bold flex items-center gap-1 shadow-sm"
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Tunnel Signal Outage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fleet Master Data Table */}
      <div className="govt-card p-6 bg-white space-y-4 shadow-sm">
        <h2 className="text-base font-black text-slate-900">HRTC Master Vehicle Registry ({buses.length})</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-3">Bus No / Reg</th>
                <th className="p-3">Route</th>
                <th className="p-3">Fuel & Emission</th>
                <th className="p-3">Driver & Conductor</th>
                <th className="p-3">Status</th>
                <th className="p-3">ETA Next Stop</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {buses.map((bus) => (
                <tr key={bus.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3">
                    <div className="font-extrabold text-blue-900 text-sm">{bus.busNumber}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{bus.registrationNumber}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{bus.routeName}</div>
                    <div className="text-[10px] text-slate-500">{bus.serviceType}</div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      <FuelBadge fuelType={bus.fuelType} />
                      <EmissionBadge emissionStandard={bus.emissionStandard} />
                    </div>
                  </td>
                  <td className="p-3 space-y-1">
                    {bus.driver && (
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-slate-500">Driver:</span>
                        <span className="font-bold text-slate-900">{bus.driver.name}</span>
                        <a href={`tel:${bus.driver.phone}`} className="text-blue-700 font-bold hover:underline text-[10px]">
                          📞 Call
                        </a>
                      </div>
                    )}
                    {bus.conductor && (
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-slate-500">Conductor:</span>
                        <span className="font-bold text-slate-900">{bus.conductor.name}</span>
                      </div>
                    )}
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      bus.status === 'ON_TIME' ? 'bg-emerald-100 text-emerald-800' :
                      bus.status === 'DELAYED' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {bus.status === 'ON_TIME' ? '🟢 On Route' : bus.status === 'DELAYED' ? '🟠 Delayed' : '🔴 Offline'}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="font-extrabold text-slate-900">{bus.etaMinutes ? `${bus.etaMinutes} min` : 'N/A'}</div>
                    <div className="text-[10px] text-slate-500">{bus.nextStopName || '-'}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
