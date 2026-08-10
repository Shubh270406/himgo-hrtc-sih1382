import React, { useEffect, useState } from 'react';
import { fetchBuses, fetchRoutes } from '../../services/api';
import { Bus, Route } from '../../types';
import { LiveMap } from '../../components/map/LiveMap';
import { RouteTimeline } from '../../components/passenger/RouteTimeline';
import { useSocket } from '../../context/SocketContext';
import { MapPin, ArrowLeft, Phone, Clock, Navigation, Zap, Fuel, ShieldCheck, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

export const LiveMapPage: React.FC = () => {
  const { socket } = useSocket();
  const [searchParams] = useSearchParams();
  const busQueryId = searchParams.get('bus');

  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [showInfoSheet, setShowInfoSheet] = useState<boolean>(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const bData = await fetchBuses();
      const rData = await fetchRoutes();
      setBuses(bData);
      setRoutes(rData);

      if (busQueryId) {
        const foundBus = bData.find((b) => b.id === busQueryId);
        if (foundBus) {
          setSelectedBus(foundBus);
          const foundRoute = rData.find((r) => r.id === foundBus.routeId);
          if (foundRoute) setSelectedRoute(foundRoute);
        }
      } else if (bData.length > 0) {
        setSelectedBus(bData[0]);
        const foundRoute = rData.find((r) => r.id === bData[0].routeId);
        if (foundRoute) setSelectedRoute(foundRoute);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!socket) return;

    socket.on('busLocationUpdated', (updatedPing: any) => {
      setBuses((prev) =>
        prev.map((b) => (b.id === updatedPing.busId ? { ...b, ...updatedPing } : b))
      );
      if (selectedBus && selectedBus.id === updatedPing.busId) {
        setSelectedBus((prev) => (prev ? { ...prev, ...updatedPing } : prev));
      }
    });

    return () => {
      socket.off('busLocationUpdated');
    };
  }, [socket, selectedBus]);

  const handleSelectBusChange = (busId: string) => {
    const found = buses.find((b) => b.id === busId);
    if (found) {
      setSelectedBus(found);
      const foundRoute = routes.find((r) => r.id === found.routeId);
      setSelectedRoute(foundRoute || null);
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header Bar: Google Maps Style */}
      <div className="govt-card p-4 bg-white flex items-center justify-between gap-4 border-b-2 border-blue-900 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
            title="Back to Search"
          >
            <ArrowLeft className="w-5 h-5 text-slate-900" />
          </Link>

          {selectedBus ? (
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-blue-900">{selectedBus.busNumber}</h1>
                <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  {selectedBus.registrationNumber}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-800">{selectedBus.routeName}</p>
            </div>
          ) : (
            <h1 className="text-lg font-black text-slate-900">Live Bus Tracking Map</h1>
          )}
        </div>

        {/* Live Status Badge */}
        {selectedBus && (
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-sm ${
            selectedBus.status === 'ON_TIME' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
            selectedBus.status === 'DELAYED' ? 'bg-orange-100 text-orange-800 border border-orange-300' : 'bg-red-100 text-red-800 border border-red-300'
          }`}>
            {selectedBus.status === 'ON_TIME' ? '🟢 Moving On Route' : selectedBus.status === 'DELAYED' ? '🟠 Delayed' : '🔴 Offline'}
          </span>
        )}
      </div>

      {/* Middle: Large Interactive Google Maps View */}
      <div className="h-[520px] relative">
        <LiveMap buses={buses} selectedRoute={selectedRoute} selectedBusId={selectedBus?.id} />

        {/* Bus Selector Floating Control */}
        <div className="absolute top-4 right-4 z-[400] bg-white p-2 rounded-lg shadow-md border border-slate-300">
          <select
            value={selectedBus?.id || ''}
            onChange={(e) => handleSelectBusChange(e.target.value)}
            className="text-xs font-bold text-slate-800 bg-slate-50 px-3 py-1.5 rounded border border-slate-300 outline-none cursor-pointer"
          >
            {buses.map((b) => (
              <option key={b.id} value={b.id}>
                {b.busNumber} ({b.routeName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bottom: Expandable Information Sheet */}
      {selectedBus && (
        <div className="govt-card p-5 bg-white space-y-4 shadow-md border-t-2 border-blue-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Live Bus Information Sheet</span>
              <h2 className="text-base font-black text-blue-900">{selectedBus.busNumber} · {selectedBus.routeName}</h2>
            </div>

            <button
              onClick={() => setShowInfoSheet(!showInfoSheet)}
              className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              {showInfoSheet ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
            </button>
          </div>

          {showInfoSheet && (
            <div className="space-y-4">
              {/* Status, ETA, Location, Driver Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-orange-600" /> ETA Arrival
                  </span>
                  <p className="text-lg font-black text-emerald-700 mt-1">
                    {selectedBus.etaMinutes ? `${selectedBus.etaMinutes} minutes` : 'Calculating'}
                  </p>
                </div>

                <div>
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-blue-600" /> Current Next Stop
                  </span>
                  <p className="text-sm font-bold text-slate-900 mt-1">
                    {selectedBus.nextStopName || 'En route'}
                  </p>
                </div>

                <div>
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-600" /> Current Location
                  </span>
                  <p className="text-xs font-bold text-slate-800 mt-1">
                    {selectedBus.currentLat.toFixed(4)}, {selectedBus.currentLng.toFixed(4)}
                  </p>
                </div>

                {selectedBus.driver && (
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-slate-500 font-semibold block">Driver</span>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedBus.driver.name}</p>
                    </div>
                    <a
                      href={`tel:${selectedBus.driver.phone}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs transition-colors shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Driver
                    </a>
                  </div>
                )}
              </div>

              {/* Vertical Route Progress Timeline */}
              {selectedRoute && (
                <div className="pt-2">
                  <RouteTimeline route={selectedRoute} activeBus={selectedBus} />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
