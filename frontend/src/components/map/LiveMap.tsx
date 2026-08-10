import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import { Bus, Route, Stop } from '../../types';
import { FuelBadge } from '../common/FuelBadge';
import { EmissionBadge } from '../common/EmissionBadge';
import { Phone, Clock, Navigation, MapPin } from 'lucide-react';

interface LiveMapProps {
  buses: Bus[];
  selectedRoute?: Route | null;
  selectedBusId?: string | null;
  osrmPolyline?: [number, number][];
}

// Major Himachal Pradesh Hubs (Shimla, Manali, Mandi, Kullu, Dharamshala, Solan)
const HPMajorHubs = [
  { name: 'Shimla', nameHindi: 'शिमला', lat: 31.1048, lng: 77.1734 },
  { name: 'Manali', nameHindi: 'मनाली', lat: 32.2432, lng: 77.1892 },
  { name: 'Mandi', nameHindi: 'मंडी', lat: 31.7087, lng: 76.9320 },
  { name: 'Kullu', nameHindi: 'कुल्लू', lat: 31.9579, lng: 77.1095 },
  { name: 'Dharamshala', nameHindi: 'धर्मशाला', lat: 32.2190, lng: 76.3234 },
  { name: 'Solan', nameHindi: 'सोलन', lat: 30.9045, lng: 77.0967 },
];

// Custom Icon for Key HP Cities
const createHubIcon = (cityName: string) => {
  return L.divIcon({
    html: `
      <div style="
        background-color: #0f172a;
        color: #ffffff;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 700;
        border: 2px solid #38bdf8;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 4px;
      ">
        <span style="color:#38bdf8;">📍</span> ${cityName}
      </div>
    `,
    className: 'custom-hub-icon',
    iconSize: [80, 24],
    iconAnchor: [40, 12],
  });
};

// Simple Clean Bus Marker Icon (Google Maps style 🚌)
const createBusIcon = (bus: Bus) => {
  let badgeColor = '#16a34a'; // Green for On-Time/EV
  if (bus.status === 'DELAYED') badgeColor = '#ea580c'; // Orange
  if (bus.status === 'OFFLINE') badgeColor = '#dc2626'; // Red

  const htmlIcon = `
    <div style="
      background-color: #ffffff;
      border: 2.5px solid ${badgeColor};
      border-radius: 50%;
      width: 38px;
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.3);
      transition: all 0.3s ease-out;
    ">
      🚌
    </div>
  `;

  return L.divIcon({
    html: htmlIcon,
    className: 'custom-clean-bus-icon',
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -19],
  });
};

// Clean Stop Pin Icon
const stopIcon = L.divIcon({
  html: `<div style="background-color:#1d4ed8; width:12px; height:12px; border-radius:50%; border:2px solid #ffffff; box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>`,
  className: 'custom-stop-icon',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

export const LiveMap: React.FC<LiveMapProps> = ({
  buses,
  selectedRoute,
  selectedBusId,
  osrmPolyline,
}) => {
  // Layer 2 & 3: GeoJSON State Data
  const [indiaStatesData, setIndiaStatesData] = useState<any>(null);
  const [himachalData, setHimachalData] = useState<any>(null);

  useEffect(() => {
    // Fetch official GIS administrative boundaries from /data
    fetch('/data/india_states.geojson')
      .then((res) => res.json())
      .then((data) => setIndiaStatesData(data))
      .catch((err) => console.warn('Could not load india_states.geojson:', err));

    fetch('/data/himachal_boundary.geojson')
      .then((res) => res.json())
      .then((data) => setHimachalData(data))
      .catch((err) => console.warn('Could not load himachal_boundary.geojson:', err));
  }, []);

  // State-level view centered on Himachal Pradesh
  const defaultCenter: [number, number] = [31.80, 77.15];
  const defaultZoom = 8; // State level zoom displaying all HP districts & major hubs

  const routePositions =
    osrmPolyline && osrmPolyline.length > 0
      ? osrmPolyline
      : selectedRoute
      ? selectedRoute.coordinates.map((c) => [c.lat, c.lng] as [number, number])
      : [];

  return (
    <div className="w-full h-full min-h-[480px] relative rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        {/* ================================================================ */}
        {/* LAYER 1: OpenStreetMap Base Road & Topography Tiles             */}
        {/* ================================================================ */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* ================================================================ */}
        {/* LAYER 2: High-Accuracy Official India State/UT GIS Boundaries     */}
        {/* ================================================================ */}
        {indiaStatesData && (
          <GeoJSON
            data={indiaStatesData}
            style={(feature) => {
              const isHP = feature?.properties?.ST_NM === 'Himachal Pradesh';
              return {
                color: isHP ? '#16a34a' : '#475569',
                weight: isHP ? 2.5 : 1.2,
                opacity: 0.7,
                fillOpacity: isHP ? 0.05 : 0.02,
                fillColor: isHP ? '#22c55e' : '#94a3b8',
              };
            }}
            onEachFeature={(feature, layer) => {
              if (feature.properties && feature.properties.ST_NM) {
                layer.bindTooltip(
                  `<div class="font-bold text-xs">${feature.properties.ST_NM} (${feature.properties.TYPE || 'State'})</div>`,
                  { sticky: true, className: 'leaflet-state-tooltip' }
                );
              }
            }}
          />
        )}

        {/* ================================================================ */}
        {/* LAYER 3: Himachal Pradesh Highlight & District GIS Boundaries     */}
        {/* ================================================================ */}
        {himachalData && (
          <GeoJSON
            data={himachalData}
            style={{
              color: '#15803d', // Himachal Emerald Green
              weight: 2.2,
              dashArray: '4, 4',
              opacity: 0.95,
              fillOpacity: 0.08,
              fillColor: '#16a34a',
            }}
            onEachFeature={(feature, layer) => {
              if (feature.properties && feature.properties.DISTRICT) {
                layer.bindTooltip(
                  `<div class="font-bold text-xs text-emerald-900">District: ${feature.properties.DISTRICT}</div>`,
                  { sticky: true }
                );
              }
            }}
          />
        )}

        {/* Key Himachal Pradesh Hubs (Shimla, Manali, Mandi, Kullu, Dharamshala, Solan) */}
        {HPMajorHubs.map((hub) => (
          <Marker
            key={hub.name}
            position={[hub.lat, hub.lng]}
            icon={createHubIcon(hub.name)}
          >
            <Popup>
              <div className="p-1 text-xs">
                <p className="font-extrabold text-slate-900 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> {hub.name} ({hub.nameHindi})
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">HRTC Major Transit Node</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* ================================================================ */}
        {/* LAYER 4: HRTC Route Polylines & Bus Stop Markers                */}
        {/* ================================================================ */}
        {routePositions.length > 0 && (
          <Polyline
            positions={routePositions}
            pathOptions={{ color: '#1d4ed8', weight: 5.5, opacity: 0.88 }}
          />
        )}

        {/* Route Stops */}
        {selectedRoute &&
          selectedRoute.stops.map((stop: Stop) => (
            <Marker key={stop.id} position={[stop.lat, stop.lng]} icon={stopIcon}>
              <Popup>
                <div className="p-1 text-xs">
                  <p className="font-bold text-slate-900">{stop.name}</p>
                  <p className="text-slate-500">{stop.nameHindi}</p>
                  <p className="text-[10px] text-blue-900 font-semibold mt-1">Stop #{stop.sequence}</p>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* ================================================================ */}
        {/* LAYER 5: Live Bus 🚌 Markers & Real-Time Tracking Status          */}
        {/* ================================================================ */}
        {buses.map((bus) => (
          <Marker
            key={bus.id}
            position={[bus.currentLat, bus.currentLng]}
            icon={createBusIcon(bus)}
          >
            <Popup>
              <div className="p-2 space-y-2 text-xs min-w-[220px]">
                <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">{bus.busNumber}</h4>
                    <p className="text-[10px] text-slate-500 font-mono">{bus.registrationNumber}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    bus.status === 'ON_TIME' ? 'bg-emerald-100 text-emerald-800' :
                    bus.status === 'DELAYED' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {bus.status === 'ON_TIME' ? '🟢 Running On Time' : bus.status === 'DELAYED' ? '🟠 Delayed' : '🔴 Offline'}
                  </span>
                </div>

                <p className="text-slate-700 font-medium">{bus.routeName}</p>

                <div className="flex flex-wrap gap-1">
                  <FuelBadge fuelType={bus.fuelType} />
                  <EmissionBadge emissionStandard={bus.emissionStandard} />
                </div>

                <div className="bg-slate-50 p-2 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1"><Navigation className="w-3.5 h-3.5 text-blue-600" /> Next Stop:</span>
                    <span className="font-bold text-slate-900">{bus.nextStopName || 'En route'}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-orange-600" /> ETA:</span>
                    <span className="font-extrabold text-emerald-700 text-sm">{bus.etaMinutes ? `${bus.etaMinutes} min` : 'Calculating'}</span>
                  </div>
                </div>

                {/* Driver Contact */}
                {bus.driver && (
                  <div className="pt-1 flex items-center justify-between text-slate-700 border-t border-slate-100">
                    <span className="text-[11px]">Driver: <strong className="text-slate-900">{bus.driver.name}</strong></span>
                    <a
                      href={`tel:${bus.driver.phone}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-900 hover:bg-blue-800 text-white font-bold text-[10px] transition-colors shadow-sm"
                    >
                      <Phone className="w-3 h-3" /> Call
                    </a>
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

