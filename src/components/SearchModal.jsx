import React, { useState } from 'react';
import { X, Search, MapPin, ArrowRight, Clock, Navigation, Bus, Train, Compass } from 'lucide-react';
import { CHENNAI_STATIONS } from '../data/transitData';

export const SearchModal = ({ isOpen, onClose, onSelectDestination }) => {
  const [query, setQuery] = useState('');
  const [selectedMode, setSelectedMode] = useState('All');

  if (!isOpen) return null;

  const filteredStations = CHENNAI_STATIONS.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.type.toLowerCase().includes(query.toLowerCase())
  );

  const popularRoutes = [
    { from: 'Alandur', to: 'T. Nagar', bus: '52C / 18A', duration: '22 mins', fare: '₹14' },
    { from: 'Alandur', to: 'Kilambakkam KCBT', bus: '70V Deluxe', duration: '45 mins', fare: '₹28' },
    { from: 'Alandur', to: 'Chennai Central', bus: 'Metro Direct', duration: '28 mins', fare: '₹30' },
    { from: 'Alandur', to: 'Chennai Airport', bus: 'Metro / 70V', duration: '8 mins', fare: '₹12' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Modal Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-[#E11D48]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Plan Your Journey</h3>
              <p className="text-xs text-slate-500">From Alandur Metro RS</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input Box */}
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search station, bus stop or landmark..."
              className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-hidden focus:border-[#E11D48] focus:ring-2 focus:ring-rose-100 shadow-xs"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs"
              >
                ×
              </button>
            )}
          </div>

          {/* Mode Filter Pills */}
          <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
            {['All', 'Bus', 'Metro', 'Suburban Train'].map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedMode(mode)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedMode === mode
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[55vh]">
          {/* Quick Popular Routes */}
          {!query && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Popular Routes</span>
                <span className="text-[11px] text-blue-600 font-semibold">From Current Location</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {popularRoutes.map((route, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      onSelectDestination(route.to);
                      onClose();
                    }}
                    className="p-3 bg-slate-50 hover:bg-rose-50/50 rounded-xl border border-slate-100 flex items-center justify-between cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:border-rose-300">
                        <Bus className="w-4 h-4 text-slate-700" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                          <span>{route.from}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                          <span>{route.to}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2 mt-0.5">
                          <span>{route.bus}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{route.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-slate-900">{route.fare}</span>
                      <span className="block text-[10px] text-emerald-600 font-semibold">Direct</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Search Results / Nearby Stations */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              {query ? 'Matching Stations' : 'Nearby Major Hubs'}
            </div>
            <div className="space-y-1">
              {filteredStations.map((station, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    onSelectDestination(station.name);
                    onClose();
                  }}
                  className="p-2.5 hover:bg-slate-50 rounded-xl flex items-center justify-between cursor-pointer border border-transparent hover:border-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">{station.name}</div>
                      <div className="text-[11px] text-slate-400">{station.type}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {station.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center text-[11px] text-slate-400">
          Integrated Multimodal Chennai Transit Network
        </div>
      </div>
    </div>
  );
};
