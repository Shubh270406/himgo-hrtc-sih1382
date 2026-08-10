import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSocket } from '../../context/SocketContext';
import { LanguageToggle } from './LanguageToggle';
import { Bus, MapPin, UserCheck, Shield, Signal } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const { isConnected } = useSocket();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Official Government Top Header Bar */}
      <header className="bg-blue-900 text-white border-b-4 border-emerald-600 px-4 py-3 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo & Government Title */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-white text-blue-900 flex items-center justify-center font-black text-xl shadow-md border border-blue-200">
              <Bus className="w-6 h-6 text-blue-900" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-white">HimGo HRTC</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white shadow-sm">
                  SIH1382
                </span>
              </div>
              <p className="text-[11px] text-blue-100 font-medium">Government of Himachal Pradesh · Transport Department</p>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-blue-950/60 p-1.5 rounded-lg border border-blue-800/80">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                isActive('/')
                  ? 'bg-white text-blue-900 shadow'
                  : 'text-blue-100 hover:bg-blue-800/60 hover:text-white'
              }`}
            >
              <Bus className="w-4 h-4" />
              {t('navSearch')}
            </Link>
            <Link
              to="/map"
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                isActive('/map')
                  ? 'bg-white text-blue-900 shadow'
                  : 'text-blue-100 hover:bg-blue-800/60 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4" />
              {t('navMap')}
            </Link>
            <Link
              to="/driver"
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                isActive('/driver')
                  ? 'bg-white text-blue-900 shadow'
                  : 'text-blue-100 hover:bg-blue-800/60 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              {t('navDriver')}
            </Link>
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                isActive('/admin')
                  ? 'bg-white text-blue-900 shadow'
                  : 'text-blue-100 hover:bg-blue-800/60 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              {t('navAdmin')}
            </Link>
          </nav>

          {/* Right Section: Signal & Language Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-950/80 border border-blue-800 text-[11px] font-semibold text-blue-200">
              <Signal className={`w-3.5 h-3.5 ${isConnected ? 'text-emerald-400' : 'text-amber-400'}`} />
              <span>{isConnected ? 'GPS Live' : 'Connecting'}</span>
            </div>

            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Mobile First) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 px-3 py-2 flex items-center justify-around shadow-lg">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
            isActive('/') ? 'text-blue-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Bus className="w-5 h-5" />
          <span>{t('navSearch')}</span>
        </Link>
        <Link
          to="/map"
          className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
            isActive('/map') ? 'text-blue-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span>{t('navMap')}</span>
        </Link>
        <Link
          to="/driver"
          className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
            isActive('/driver') ? 'text-blue-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <UserCheck className="w-5 h-5" />
          <span>{t('navDriver')}</span>
        </Link>
        <Link
          to="/admin"
          className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
            isActive('/admin') ? 'text-blue-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Shield className="w-5 h-5" />
          <span>{t('navAdmin')}</span>
        </Link>
      </div>
    </>
  );
};
