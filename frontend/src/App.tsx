import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { SocketProvider } from './context/SocketContext';
import { Navbar } from './components/common/Navbar';
import { HomeSearch } from './pages/passenger/HomeSearch';
import { LiveMapPage } from './pages/passenger/LiveMapPage';
import { DriverPortal } from './pages/driver/DriverPortal';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <SocketProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
              <Routes>
                <Route path="/" element={<HomeSearch />} />
                <Route path="/map" element={<LiveMapPage />} />
                <Route path="/driver" element={<DriverPortal />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            <footer className="glass-panel border-t border-slate-800/80 py-4 px-4 text-center text-xs text-slate-400">
              <p>HimGo Smart Transit Platform &copy; 2026 Government of Himachal Pradesh (HRTC) · SIH1382</p>
            </footer>
          </div>
        </BrowserRouter>
      </SocketProvider>
    </LanguageProvider>
  );
};

export default App;
