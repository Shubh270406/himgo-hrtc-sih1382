import React from 'react';
import { Route, Stop, Bus } from '../../types';
import { Clock, Navigation, CheckCircle2 } from 'lucide-react';

interface RouteTimelineProps {
  route: Route;
  activeBus?: Bus;
}

export const RouteTimeline: React.FC<RouteTimelineProps> = ({ route, activeBus }) => {
  const currentNextStopId = activeBus?.nextStopId;

  return (
    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div>
          <h4 className="text-xs font-black text-blue-900 uppercase tracking-wider">Route Timeline Sequence</h4>
          <p className="text-xs font-medium text-slate-600">{route.routeNumber} · {route.name}</p>
        </div>
        <span className="text-[11px] font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
          {route.distanceKm} km
        </span>
      </div>

      {/* Vertical Timeline List */}
      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-300">
        {route.stops.map((stop: Stop) => {
          const isNext = stop.id === currentNextStopId;
          const isPassed = activeBus ? stop.sequence < (route.stops.find((s) => s.id === currentNextStopId)?.sequence || 99) : false;

          return (
            <div key={stop.id} className="relative flex items-start justify-between">
              {/* Timeline Node Marker */}
              <div
                className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                  isNext
                    ? 'bg-blue-900 border-blue-900 text-white scale-110 shadow'
                    : isPassed
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-slate-300 text-slate-400'
                }`}
              >
                {isNext ? (
                  <Navigation className="w-3 h-3 fill-white" />
                ) : isPassed ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                )}
              </div>

              {/* Stop Information */}
              <div>
                <div className="flex items-center gap-2">
                  <h5 className={`text-xs font-bold ${isNext ? 'text-blue-900' : isPassed ? 'text-slate-800' : 'text-slate-600'}`}>
                    {stop.name}
                  </h5>
                  <span className="text-[10px] text-slate-400 font-mono">#{stop.sequence}</span>
                </div>
                <p className="text-[11px] text-slate-500">{stop.nameHindi}</p>
              </div>

              {/* Time Status */}
              <div className="text-right">
                {isNext ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 border border-blue-200">
                    <Clock className="w-3 h-3 text-blue-800" />
                    Next Stop ({activeBus?.etaMinutes ? `${activeBus.etaMinutes} min` : 'Approaching'})
                  </span>
                ) : isPassed ? (
                  <span className="text-[10px] font-semibold text-emerald-700">Passed</span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-400">Scheduled</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
