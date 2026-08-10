import React, { useState } from 'react';
import { sendDriverOtp, verifyDriverOtp, toggleDriverDuty } from '../../services/api';
import { Driver, Bus } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { UserCheck, Phone, KeyRound, Play, Square, CheckCircle2, Shield, Bus as BusIcon, Route as RouteIcon } from 'lucide-react';

export const DriverPortal: React.FC = () => {
  const { t } = useLanguage();

  const [phone, setPhone] = useState<string>('9816012345');
  const [otp, setOtp] = useState<string>('');
  const [step, setStep] = useState<'PHONE' | 'OTP' | 'DUTY'>('PHONE');
  const [driver, setDriver] = useState<Driver | null>(null);
  const [assignedBus, setAssignedBus] = useState<Bus | null>(null);
  const [isDutyActive, setIsDutyActive] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const res = await sendDriverOtp(phone);
      if (res.success) {
        setMessage(res.message);
        setStep('OTP');
      } else {
        setError(res.message || 'Mobile number not registered with HRTC.');
      }
    } catch (err) {
      setError('Failed to send OTP. Ensure backend is running.');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const res = await verifyDriverOtp(phone, otp);
      if (res.success && res.driver) {
        setDriver(res.driver);
        setAssignedBus(res.assignedBus || null);
        setStep('DUTY');
      } else {
        setError(res.error || 'Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('OTP verification failed.');
    }
  };

  const handleToggleDuty = async (start: boolean) => {
    if (!assignedBus) return;
    try {
      const ok = await toggleDriverDuty(assignedBus.id, start ? 'start' : 'end');
      if (ok) {
        setIsDutyActive(start);
        setMessage(start ? 'Duty Started — GPS Sharing Active' : 'Duty Ended.');
      }
    } catch (err) {
      setError('Failed to update duty state.');
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 space-y-6">
      {/* Header Banner */}
      <div className="govt-card p-6 text-center bg-white space-y-2 border-t-4 border-blue-900 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-900 mx-auto flex items-center justify-center border border-blue-200">
          <UserCheck className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-black text-slate-900">HRTC Driver Duty Portal</h1>
        <p className="text-xs text-slate-600 font-medium">Simple Mobile OTP Verification for HRTC Drivers</p>
      </div>

      {/* Step 1: Mobile Phone Entry */}
      {step === 'PHONE' && (
        <form onSubmit={handleSendOtp} className="govt-card p-6 bg-white space-y-4">
          <label className="block space-y-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <Phone className="w-4 h-4 text-blue-800" />
              Enter Mobile Number
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9816012345"
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-mono text-base outline-none focus:border-blue-900"
              required
            />
            <p className="text-[11px] text-slate-500">Registered HRTC Mobile Number</p>
          </label>

          {error && <p className="text-xs text-red-700 bg-red-50 p-3 rounded border border-red-200">{error}</p>}

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-sm shadow transition-all active:scale-95"
          >
            Send OTP Verification
          </button>
        </form>
      )}

      {/* Step 2: OTP Verification */}
      {step === 'OTP' && (
        <form onSubmit={handleVerifyOtp} className="govt-card p-6 bg-white space-y-4">
          {message && <p className="text-xs text-emerald-800 bg-emerald-50 p-3 rounded border border-emerald-200 font-medium">{message}</p>}

          <label className="block space-y-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <KeyRound className="w-4 h-4 text-blue-800" />
              Enter 4-Digit OTP
            </span>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="1234"
              maxLength={4}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-mono text-center text-xl font-bold tracking-widest outline-none focus:border-blue-900"
              required
            />
          </label>

          {error && <p className="text-xs text-red-700 bg-red-50 p-3 rounded border border-red-200">{error}</p>}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('PHONE')}
              className="w-1/3 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
            >
              Back
            </button>
            <button
              type="submit"
              className="w-2/3 py-3 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-black text-sm shadow transition-all active:scale-95"
            >
              Verify OTP
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Extremely Simple Driver Duty Screen */}
      {step === 'DUTY' && driver && (
        <div className="govt-card p-6 bg-white space-y-6 shadow-md">
          {/* Welcome Driver Header */}
          <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Driver Duty Profile</span>
              <h2 className="text-xl font-black text-slate-900">Good Morning, {driver.name}</h2>
              <p className="text-xs text-slate-600 font-medium">{driver.phone}</p>
            </div>
            <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-900 text-xs font-bold border border-blue-200">
              Verified
            </span>
          </div>

          {assignedBus ? (
            <div className="space-y-6">
              {/* Duty Details Card */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <BusIcon className="w-4 h-4 text-blue-800" /> Assigned Bus
                  </span>
                  <span className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {assignedBus.registrationNumber}
                  </span>
                </div>
                <h3 className="text-lg font-black text-blue-900">{assignedBus.busNumber}</h3>

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <RouteIcon className="w-4 h-4 text-emerald-700" /> Route
                  </span>
                  <span className="font-bold text-slate-900">{assignedBus.routeName}</span>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold">GPS Status</span>
                  <span className={`font-bold ${isDutyActive ? 'text-emerald-700' : 'text-slate-600'}`}>
                    {isDutyActive ? '🟢 Active' : '⚪ Standby'}
                  </span>
                </div>
              </div>

              {/* Large High-Contrast Buttons for Driver */}
              {!isDutyActive ? (
                <button
                  onClick={() => handleToggleDuty(true)}
                  className="w-full py-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-lg flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95"
                >
                  <Play className="w-6 h-6 fill-white" />
                  START TRIP
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-emerald-900 font-black text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      TRIP ACTIVE — GPS LIVE
                    </div>
                    <p className="text-xs text-emerald-700">Broadcasting location pings to HRTC Transport Server</p>
                  </div>

                  <button
                    onClick={() => handleToggleDuty(false)}
                    className="w-full py-5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black text-lg flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95"
                  >
                    <Square className="w-6 h-6 fill-white" />
                    END TRIP
                  </button>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-600">No active bus assigned to your driver profile today.</p>
          )}
        </div>
      )}
    </div>
  );
};
