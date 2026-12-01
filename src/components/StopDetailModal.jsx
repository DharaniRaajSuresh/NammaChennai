import React from 'react';
import { X, MapPin, Bus, Train, Navigation, Compass, ExternalLink } from 'lucide-react';

export const StopDetailModal = ({ stop, isOpen, onClose, onSelectBus }) => {
  if (!isOpen || !stop) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">{stop.name}</h3>
              <p className="text-xs text-slate-500">Major Multimodal Interchange • Alandur</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Transit Facilities */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-around text-center text-xs">
          <div>
            <span className="block font-bold text-slate-900 text-sm">Blue & Green</span>
            <span className="text-slate-500 text-[11px]">Metro Lines</span>
          </div>
          <div className="h-6 w-px bg-slate-200"></div>
          <div>
            <span className="block font-bold text-slate-900 text-sm">16 Active</span>
            <span className="text-slate-500 text-[11px]">Bus Routes</span>
          </div>
          <div className="h-6 w-px bg-slate-200"></div>
          <div>
            <span className="block font-bold text-slate-900 text-sm">Multi-level</span>
            <span className="text-slate-500 text-[11px]">EV Parking</span>
          </div>
        </div>

        {/* Directions & Buses list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Buses passing through {stop.name}
          </div>

          <div className="space-y-3">
            {stop.directions.flatMap(d => d.buses).map((bus) => (
              <div
                key={bus.id}
                onClick={() => {
                  onSelectBus(bus);
                  onClose();
                }}
                className="p-3 bg-white rounded-xl border border-slate-200 hover:border-blue-400 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-10 rounded-lg bg-[#FEE280] font-black text-slate-900 flex items-center justify-center text-sm border border-amber-300">
                    {bus.routeNo}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 group-hover:text-blue-600">
                      {bus.fullDestination || bus.destination}
                    </div>
                    <div className="text-xs text-slate-500">
                      {bus.typeDesc} • {bus.frequency}
                    </div>
                  </div>
                </div>

                <span className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 font-bold text-xs">
                  {bus.etaText}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
          <button
            onClick={onClose}
            className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl text-sm hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
