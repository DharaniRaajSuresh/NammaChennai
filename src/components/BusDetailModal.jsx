import React, { useState } from 'react';
import { X, Radio, Clock, Users, ShieldCheck, MapPin, ChevronRight, Bus, AlertCircle } from 'lucide-react';

export const BusDetailModal = ({ bus, isOpen, onClose }) => {
  if (!isOpen || !bus) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Modal Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Yellow Route Badge */}
            <div className="w-12 h-12 rounded-xl bg-[#FEE280] flex items-center justify-center font-black text-slate-900 text-lg border border-amber-300 shadow-xs">
              {bus.routeNo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-base">{bus.fullDestination || bus.destination}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span className="px-1.5 py-0.5 rounded bg-slate-100 font-semibold text-slate-700 text-[10px]">
                  {bus.type}
                </span>
                <span>•</span>
                <span>{bus.typeDesc}</span>
                <span>•</span>
                <span className="font-semibold text-slate-700">{bus.fare}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Status Pill Bar */}
        <div className="bg-emerald-50 px-4 py-2.5 border-b border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            </div>
            <span className="text-xs font-bold text-emerald-900">
              {bus.live ? `Live Tracking • Arriving in ${bus.etaText}` : `Scheduled Departure • ${bus.etaText}`}
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
            <Users className="w-3.5 h-3.5" />
            <span>{bus.occupancy || 'Normal'}</span>
          </div>
        </div>

        {/* Route stops list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-[50vh]">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Route Stops & Timetable
          </div>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
            {(bus.stops || [
              { name: 'Origin Terminal', time: '8:45 PM', passed: true },
              { name: 'Alandur Metro RS', time: '9:02 PM', current: true },
              { name: 'St. Thomas Mount', time: '9:08 PM', passed: false },
              { name: 'Destination Terminal', time: '9:35 PM', passed: false }
            ]).map((stop, i) => (
              <div key={i} className="relative flex items-start justify-between">
                {/* Node icon */}
                <div
                  className={`absolute -left-6 top-0.5 w-3.5 h-3.5 rounded-full border-2 bg-white flex items-center justify-center ${
                    stop.current
                      ? 'border-[#E11D48] ring-4 ring-rose-100'
                      : stop.passed
                      ? 'border-emerald-500 bg-emerald-500'
                      : 'border-slate-300'
                  }`}
                >
                  {stop.current && <span className="w-1.5 h-1.5 bg-[#E11D48] rounded-full"></span>}
                </div>

                <div className="pl-2">
                  <div className={`text-sm font-bold ${stop.current ? 'text-[#E11D48]' : stop.passed ? 'text-slate-400' : 'text-slate-800'}`}>
                    {stop.name}
                    {stop.current && (
                      <span className="ml-2 px-2 py-0.5 rounded-full bg-rose-50 text-[#E11D48] text-[10px] font-bold">
                        Nearby Stop
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {stop.passed ? 'Departed' : stop.current ? 'Approaching' : 'Expected'}
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs font-semibold ${stop.current ? 'text-[#E11D48]' : 'text-slate-500'}`}>
                    {stop.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <Bus className="w-4 h-4" />
            <span>Book Ticket for {bus.routeNo}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
