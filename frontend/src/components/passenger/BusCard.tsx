import React, { useState } from 'react';
import { Bus, Route } from '../../types';
import { FuelBadge } from '../common/FuelBadge';
import { EmissionBadge } from '../common/EmissionBadge';
import { RouteTimeline } from './RouteTimeline';
import { useLanguage } from '../../context/LanguageContext';
import { Phone, Clock, Navigation, Bookmark, Share2, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { fetchRouteById } from '../../services/api';
import { useNavigate } from 'react-router-dom';

interface BusCardProps {
  bus: Bus;
  onSelect?: (bus: Bus) => void;
}

export const BusCard: React.FC<BusCardProps> = ({ bus, onSelect }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [isFavorite, setIsFavorite] = useState<boolean>(() => {
    const saved = localStorage.getItem('fav_buses');
    return saved ? JSON.parse(saved).includes(bus.id) : false;
  });
  const [showTimeline, setShowTimeline] = useState<boolean>(false);
  const [routeDetail, setRouteDetail] = useState<Route | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const saved = localStorage.getItem('fav_buses');
    const favs: string[] = saved ? JSON.parse(saved) : [];
    let updated: string[];

    if (favs.includes(bus.id)) {
      updated = favs.filter((id) => id !== bus.id);
      setIsFavorite(false);
    } else {
      updated = [...favs, bus.id];
      setIsFavorite(true);
    }
    localStorage.setItem('fav_buses', JSON.stringify(updated));
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/map?bus=${bus.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleTimeline = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!showTimeline && !routeDetail) {
      const data = await fetchRouteById(bus.routeId);
      setRouteDetail(data);
    }
    setShowTimeline(!showTimeline);
  };

  const handleTrackBus = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/map?bus=${bus.id}`);
  };

  return (
    <div
      onClick={() => onSelect && onSelect(bus)}
      className="govt-card govt-card-hover p-5 space-y-4 cursor-pointer"
    >
      {/* Top Header Row: redBus Style */}
      <div className="flex items-start justify-between border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-blue-900 tracking-tight">{bus.busNumber}</h3>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              {bus.registrationNumber}
            </span>
          </div>
          <p className="text-sm font-bold text-slate-800 mt-0.5">{bus.routeName}</p>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleFavorite}
            className={`p-1.5 rounded border transition-colors ${
              isFavorite
                ? 'bg-amber-50 text-amber-600 border-amber-200'
                : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-700'
            }`}
            title="Bookmark Favorite"
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="p-1.5 rounded bg-slate-50 text-slate-400 border border-slate-200 hover:text-slate-700 transition-colors relative"
            title="Share Bus Location URL"
          >
            <Share2 className="w-4 h-4" />
            {copied && (
              <span className="absolute -top-7 right-0 text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded font-bold shadow">
                Link Copied!
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Grid: Departure, Current Status, Arriving ETA */}
      <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
        <div>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">Departure</span>
          <span className="font-extrabold text-slate-900 mt-0.5 block">08:30 AM</span>
        </div>

        <div>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">Current Status</span>
          <span className="font-bold text-emerald-700 mt-0.5 block">
            {bus.status === 'ON_TIME' ? '🟢 On Route' : bus.status === 'DELAYED' ? '🟠 Delayed' : '🔴 Offline'}
          </span>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">Arriving</span>
          <span className="font-black text-blue-900 text-sm mt-0.5 block">
            {bus.etaMinutes ? `${bus.etaMinutes} min` : 'Calculating'}
          </span>
        </div>
      </div>

      {/* Badges row: Fuel & Emission */}
      <div className="flex flex-wrap items-center gap-2">
        <FuelBadge fuelType={bus.fuelType} />
        <EmissionBadge emissionStandard={bus.emissionStandard} />
      </div>

      {/* Driver & Conductor Details */}
      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs border-t border-slate-100">
        {bus.driver && (
          <div className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-500 block">Driver</span>
              <span className="font-bold text-slate-900">{bus.driver.name}</span>
            </div>
            <a
              href={`tel:${bus.driver.phone}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-700 hover:bg-blue-800 text-white font-bold text-[11px] transition-colors"
            >
              <Phone className="w-3 h-3" /> Call
            </a>
          </div>
        )}

        {bus.conductor && (
          <div className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-500 block">Conductor</span>
              <span className="font-bold text-slate-900">{bus.conductor.name}</span>
            </div>
            <a
              href={`tel:${bus.conductor.phone}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white font-bold text-[11px] transition-colors"
            >
              <Phone className="w-3 h-3" /> Call
            </a>
          </div>
        )}
      </div>

      {/* Primary Action CTA Button [Track Bus] */}
      <div className="pt-1 flex items-center justify-between gap-3">
        <button
          onClick={handleToggleTimeline}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
        >
          {showTimeline ? 'Hide Timeline' : 'View Route Timeline'}
          {showTimeline ? <ChevronUp className="w-4 h-4 text-blue-700" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
        </button>

        <button
          onClick={handleTrackBus}
          className="px-5 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-black text-xs flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
        >
          <MapPin className="w-4 h-4" />
          Track Bus
        </button>
      </div>

      {/* Route Timeline Expandable */}
      {showTimeline && routeDetail && (
        <div className="pt-2">
          <RouteTimeline route={routeDetail} activeBus={bus} />
        </div>
      )}
    </div>
  );
};
