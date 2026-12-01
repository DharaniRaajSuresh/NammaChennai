import React, { useState, useEffect } from 'react';
import { X, QrCode, KeyRound, RefreshCw, CheckCircle2, ShieldCheck, Bus, Sparkles } from 'lucide-react';

export const BusTicketQrModal = ({ isOpen, onClose, initialMode = 'qr' }) => {
  const [activeMode, setActiveMode] = useState(initialMode);
  const [otp, setOtp] = useState('7429');
  const [secondsLeft, setSecondsLeft] = useState(118);
  const [busNoInput, setBusNoInput] = useState('52C');
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    setActiveMode(initialMode === 'otp' ? 'otp' : 'qr');
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 120));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const regenerateOtp = () => {
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setOtp(newOtp);
    setSecondsLeft(120);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">MTC Digital Transit Pass</h3>
              <p className="text-xs text-slate-500">Government of Tamil Nadu • CUMTA</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toggle Mode: QR Ticket vs Bus OTP */}
        <div className="p-3 bg-slate-50 border-b border-slate-100 flex justify-center">
          <div className="bg-slate-200 p-1 rounded-xl flex w-full max-w-xs">
            <button
              onClick={() => setActiveMode('qr')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeMode === 'qr'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Bus QR Code</span>
            </button>
            <button
              onClick={() => setActiveMode('otp')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeMode === 'otp'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Bus OTP Code</span>
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-5 text-center flex flex-col items-center justify-center space-y-4">
          {activeMode === 'qr' ? (
            <div className="w-full flex flex-col items-center">
              {/* Dynamic Animated QR Card */}
              <div className="relative p-6 bg-gradient-to-b from-blue-50/50 to-slate-50 rounded-2xl border-2 border-blue-200/80 shadow-inner flex flex-col items-center">
                {/* Pulsing Live Security Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                  <span>Active & Verified</span>
                </div>

                {/* QR Code Graphic */}
                <div className="p-3 bg-white rounded-xl shadow-md border border-slate-200">
                  <svg viewBox="0 0 160 160" className="w-44 h-44">
                    {/* Mock QR Matrix */}
                    <rect width="160" height="160" fill="white" />
                    {/* Corners */}
                    <rect x="10" y="10" width="40" height="40" rx="6" fill="#1E293B" />
                    <rect x="18" y="18" width="24" height="24" rx="3" fill="white" />
                    <rect x="24" y="24" width="12" height="12" rx="2" fill="#2563EB" />

                    <rect x="110" y="10" width="40" height="40" rx="6" fill="#1E293B" />
                    <rect x="118" y="18" width="24" height="24" rx="3" fill="white" />
                    <rect x="124" y="24" width="12" height="12" rx="2" fill="#2563EB" />

                    <rect x="10" y="110" width="40" height="40" rx="6" fill="#1E293B" />
                    <rect x="18" y="118" width="24" height="24" rx="3" fill="white" />
                    <rect x="24" y="124" width="12" height="12" rx="2" fill="#2563EB" />

                    {/* Data modules */}
                    <rect x="60" y="15" width="10" height="10" fill="#1E293B" />
                    <rect x="75" y="15" width="10" height="10" fill="#1E293B" />
                    <rect x="90" y="25" width="10" height="10" fill="#1E293B" />
                    <rect x="60" y="35" width="15" height="10" fill="#1E293B" />
                    
                    <rect x="15" y="60" width="20" height="10" fill="#1E293B" />
                    <rect x="40" y="60" width="15" height="15" fill="#1E293B" />
                    <rect x="60" y="60" width="40" height="40" rx="4" fill="#E11D48" />
                    {/* Center Logo in QR */}
                    <text x="80" y="85" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">MTC</text>

                    <rect x="110" y="60" width="15" height="10" fill="#1E293B" />
                    <rect x="130" y="65" width="15" height="10" fill="#1E293B" />

                    <rect x="60" y="110" width="10" height="15" fill="#1E293B" />
                    <rect x="80" y="115" width="15" height="10" fill="#1E293B" />
                    <rect x="100" y="110" width="10" height="15" fill="#1E293B" />
                    <rect x="120" y="110" width="25" height="10" fill="#1E293B" />
                    <rect x="125" y="130" width="20" height="15" fill="#1E293B" />
                  </svg>
                </div>

                {/* Animated Scan Line */}
                <p className="text-xs text-slate-500 font-medium mt-3">
                  Show this QR to the MTC Conductor or Validator Machine
                </p>
                <div className="text-[11px] font-mono text-slate-400 mt-1">
                  Auto refreshes in {secondsLeft}s
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center">
              {/* Bus OTP Card */}
              <div className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  One Time Ticket PIN
                </span>
                <div className="flex gap-2 my-2">
                  {otp.split('').map((digit, i) => (
                    <div
                      key={i}
                      className="w-12 h-14 rounded-xl bg-white border-2 border-blue-400 shadow-sm flex items-center justify-center text-2xl font-black text-slate-900"
                    >
                      {digit}
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-600 mt-2">
                  Tell this 4-digit PIN to the bus conductor to print or validate your paper ticket.
                </p>

                <button
                  onClick={regenerateOtp}
                  className="mt-4 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Generate New OTP</span>
                </button>
              </div>

              {/* Quick Bus Number Input */}
              <div className="w-full mt-4 p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bus className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-600">Bus Number:</span>
                </div>
                <input
                  type="text"
                  value={busNoInput}
                  onChange={(e) => setBusNoInput(e.target.value.toUpperCase())}
                  className="w-24 text-center font-bold text-slate-800 bg-slate-100 py-1 rounded-md text-xs border border-slate-200 focus:outline-hidden"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#E11D48] hover:bg-rose-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
