import React, { useState } from 'react';
import { Search, ArrowUpRight, ChevronRight, ArrowRight } from 'lucide-react';
import { NEARBY_STOP } from '../data/transitData';
import { MapHeaderBackground } from '../components/Illustrations';

export const HomeScreen = ({ 
  onOpenSearch, 
  onSelectBus, 
  onSelectStop,
  hasActiveJourney = true,
  onTrackJourney
}) => {
  const [selectedTransport, setSelectedTransport] = useState('bus');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [showAllBuses, setShowAllBuses] = useState(false);

  // Exact 3D Transport Mode cards extracted directly from the real app
  const transportCards = [
    { id: 'bus', label: 'Bus', image: '/assets/cards/card_bus_clean.png', icon: '/assets/cards/icon_bus.png' },
    { id: 'metro', label: 'Metro', image: '/assets/cards/card_metro_clean.png', icon: '/assets/cards/icon_metro.png' },
    { id: 'train', label: 'Train', image: '/assets/cards/card_train_clean.png', icon: '/assets/cards/icon_train.png' },
    { id: 'auto', label: 'Auto', image: '/assets/cards/card_auto_clean.png', icon: '/assets/cards/icon_auto.png' },
    { id: 'private', label: 'Private', image: '/assets/cards/card_private_full.png', icon: '/assets/cards/icon_private.png' },
  ];

  return (
    <div className="w-full flex-1 flex flex-col bg-[#F3F4F6] pb-24 overflow-y-auto no-scrollbar select-none">
      
      {/* 1. TOP MAP HEADER SECTION */}
      <div className="relative w-full h-[235px] shrink-0 overflow-hidden">
        {/* Background Map Artwork */}
        <MapHeaderBackground />

        {/* Content over map */}
        <div className="relative z-10 pt-7 px-4 flex flex-col items-center text-center">
          {/* Location line: "You are in ↗ Alandur." */}
          <div className="flex items-center justify-center gap-1 text-[17px] font-medium text-slate-800 tracking-tight">
            <span>You are in</span>
            <button 
              onClick={() => onSelectStop && onSelectStop(NEARBY_STOP)}
              className="inline-flex items-center font-bold text-slate-900 underline underline-offset-3 hover:text-blue-700 transition-colors cursor-pointer ml-0.5"
            >
              <ArrowUpRight className="w-4 h-4 mr-0.5 stroke-[2.5]" />
              <span>{NEARBY_STOP.area}.</span>
            </button>
          </div>

          {/* Bus Count line: "There are 🚌 2 buses ↗ around you." matching screenshot media_1792689358862_a64270b2.png */}
          <div className="flex items-center justify-center gap-1.5 text-[17px] font-medium text-slate-800 tracking-tight mt-1">
            <span>There are</span>
            <span className="text-lg">🚌</span>
            <button 
              onClick={() => setShowAllBuses(prev => !prev)}
              className="inline-flex items-center font-bold text-slate-900 underline underline-offset-3 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <span>2 buses</span>
              <ArrowUpRight className="w-4 h-4 ml-0.5 stroke-[2.5]" />
            </button>
            <span>around you.</span>
          </div>

          {/* Vibrant Red-to-Magenta Pill Search Bar: "Where are you going?" */}
          <div className="w-full max-w-[345px] mt-4">
            <button
              onClick={onOpenSearch}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FF007A] via-[#FF0055] to-[#FF4500] text-white font-bold text-[17px] tracking-tight flex items-center justify-between shadow-[0_6px_20px_rgba(255,0,100,0.35)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span className="font-bold text-white drop-shadow-2xs">Where are you going?</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-2xs">
                <Search className="w-5 h-5 stroke-[2.8]" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 2. EXACT 3D TRANSPORT MODE CARDS (Horizontal Row) */}
      <div className="w-full px-4 -mt-3 z-10">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
          {transportCards.map((card) => {
            const isSelected = selectedTransport === card.id;
            return (
              <button
                key={card.id}
                onClick={() => setSelectedTransport(card.id)}
                className={`flex flex-col items-center justify-center w-[76px] h-[88px] rounded-2xl bg-white transition-all shadow-[0_2px_8px_rgba(0,0,0,0.06)] shrink-0 border overflow-hidden cursor-pointer ${
                  isSelected ? 'border-slate-800 ring-2 ring-slate-800/10' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="h-12 w-full flex items-center justify-center pt-1">
                  <img
                    src={card.icon}
                    alt={card.label}
                    className="max-h-11 max-w-[70px] object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-slate-800 pb-1.5">
                  {card.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. EXACT METRO YELLOW LINE PROMO BANNER */}
      <div className="w-full px-4 mt-5">
        <div className="relative overflow-hidden rounded-2xl shadow-sm border border-amber-200 cursor-pointer active:scale-[0.99] transition-transform">
          <img
            src="/assets/cards/metro_discount_banner.png"
            alt="Get 30% OFF on Metro Tickets"
            className="w-full h-auto object-cover rounded-2xl"
            onClick={onOpenSearch}
          />
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              onClick={() => setBannerIndex(idx)}
              className={`rounded-full transition-all ${
                bannerIndex === idx ? 'w-2 h-2 bg-slate-900' : 'w-2 h-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 4. EXACT "JOURNEY IN PROGRESS" FLOATING CARD matching media_1792689358862_a64270b2.png */}
      {hasActiveJourney && (
        <div className="w-full px-4 mt-4">
          <div
            onClick={onTrackJourney}
            className="bg-white rounded-2xl p-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-slate-100 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-all hover:border-emerald-300"
          >
            <div className="flex items-center gap-3.5">
              {/* Circular Green Icon with white bus/metro symbol */}
              <div className="w-12 h-12 rounded-full bg-[#10B981] flex items-center justify-center text-white shadow-xs shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-white" strokeWidth="2.5">
                  <rect x="4" y="3" width="16" height="15" rx="3" />
                  <path d="M4 11h16" />
                  <circle cx="8" cy="15" r="1.5" fill="white" />
                  <circle cx="16" cy="15" r="1.5" fill="white" />
                  <path d="M6 18l-2 3" />
                  <path d="M18 18l2 3" />
                </svg>
              </div>

              <div>
                <h3 className="text-base font-black text-slate-900 tracking-tight leading-tight">
                  Journey in progress
                </h3>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Tap to track your journey
                </p>
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-slate-400 stroke-[2.5]" />
          </div>
        </div>
      )}

      {/* 5. TRACK YOUR BUSES SECTION */}
      <div className="w-full px-4 mt-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Track your buses
          </h2>
        </div>

        {/* Nearby Stop Row with "Show all >" button */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-baseline gap-1 text-sm">
            <span className="text-slate-800 font-semibold">Nearby Stop:</span>
            <button 
              onClick={() => onSelectStop && onSelectStop(NEARBY_STOP)}
              className="font-bold text-slate-950 underline underline-offset-3 hover:text-blue-700 transition-colors"
            >
              {NEARBY_STOP.name}
            </button>
          </div>

          <button
            onClick={() => setShowAllBuses(prev => !prev)}
            className="px-3.5 py-1.5 rounded-full bg-[#007AFF] hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
          >
            <span>{showAllBuses ? 'Show less' : 'Show all'}</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>

        {/* BUS ROUTE CARDS */}
        <div className="space-y-3.5">
          {NEARBY_STOP.directions.map((direction, dIdx) => (
            <div
              key={dIdx}
              className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-slate-100/80"
            >
              {/* Direction Header */}
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-3 border-b border-slate-100 pb-2.5">
                <span className="truncate max-w-[210px] uppercase font-bold text-slate-500 tracking-wide text-[11px]">
                  {direction.directionName}
                </span>
                {direction.subtext && (
                  <button
                    onClick={() => setShowAllBuses(true)}
                    className="text-[#007AFF] font-bold text-xs hover:underline"
                  >
                    {direction.subtext}
                  </button>
                )}
              </div>

              {/* Buses in this direction */}
              <div className="space-y-4">
                {direction.buses.slice(0, showAllBuses ? undefined : (dIdx === 0 ? 2 : 1)).map((bus) => (
                  <div
                    key={bus.id}
                    onClick={() => onSelectBus(bus)}
                    className="flex items-start justify-between cursor-pointer group hover:bg-slate-50/80 p-1.5 -m-1.5 rounded-xl transition-colors"
                  >
                    {/* Left: Route Badge & Destination */}
                    <div className="flex items-start gap-3">
                      {/* Yellow Route Badge */}
                      <div className="w-13 h-11 rounded-xl bg-[#FEE280] flex items-center justify-center font-black text-slate-900 text-base border border-amber-300 shadow-2xs group-hover:scale-105 transition-transform">
                        {bus.routeNo}
                      </div>

                      <div>
                        {/* Destination */}
                        <div className="text-[15px] font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {bus.destination}
                        </div>

                        {/* Badges & Frequency subtext */}
                        <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold text-slate-500">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                            {bus.type}
                          </span>
                          {bus.subtext && (
                            <span className="text-slate-400 font-medium uppercase text-[9.5px]">
                              {bus.subtext}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Live ETA or Scheduled time */}
                    <div className="flex flex-col items-end shrink-0 pt-0.5">
                      {bus.live ? (
                        <div className="flex items-center gap-1.5">
                          {/* Live signal waves icon */}
                          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-slate-400" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                            <circle cx="12" cy="20" r="1" fill="currentColor" />
                          </svg>

                          {/* Green ETA pill */}
                          <div className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-bold text-xs flex items-center gap-1">
                            <span>{bus.etaText}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold text-xs">
                          {bus.etaText}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
