import React, { useState } from 'react';
import { Headphones, Check } from 'lucide-react';
import { BUS_PASSES } from '../data/transitData';

export const PassScreen = ({ onBuyPass, onContactSupport }) => {
  const [selectedPassId, setSelectedPassId] = useState('pass-1000');

  const selectedPass = BUS_PASSES.find((p) => p.id === selectedPassId) || BUS_PASSES[0];

  return (
    <div className="w-full flex-1 flex flex-col bg-[#F8F9FA] pb-24 overflow-y-auto no-scrollbar select-none">
      {/* 1. Header with Support Icon */}
      <div className="pt-6 pb-3 px-5 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">
          Explore City with Passes
        </h1>
        <button
          onClick={onContactSupport}
          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <Headphones className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>

      {/* 2. Exact Hero Pass Banner Image from Screenshot media_1792683170397_9048e7ca.png */}
      <div className="px-4">
        <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
          <img
            src="/assets/cards/pass_hero_banner.png"
            alt="Explore City with Passes - Bus Pass"
            className="w-full h-auto object-cover rounded-3xl"
          />
        </div>
      </div>

      {/* 3. CHOOSE YOUR PASS SECTION */}
      <div className="px-5 mt-6">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          CHOOSE YOUR PASS
        </div>

        {/* Pass Options List with Exact Medallion Graphics */}
        <div className="space-y-4">
          {BUS_PASSES.map((pass) => {
            const isSelected = selectedPassId === pass.id;
            return (
              <div
                key={pass.id}
                onClick={() => setSelectedPassId(pass.id)}
                className={`relative bg-white rounded-2xl p-4 transition-all cursor-pointer shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center justify-between ${
                  isSelected
                    ? 'border-2 border-[#0077FF]'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Selected Checkmark Badge on top-right */}
                {isSelected && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#0077FF] text-white flex items-center justify-center shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}

                {/* Left: Exact Medallion Card Graphic */}
                <div className="flex items-center gap-4">
                  <div className="w-13 h-15 shrink-0 flex items-center justify-center">
                    <img
                      src={pass.badgeColor === 'gold' ? '/assets/cards/gold_medal_exact.png' : '/assets/cards/silver_medal_exact.png'}
                      alt={pass.name}
                      className="max-w-full max-h-full object-contain rounded-lg"
                    />
                  </div>

                  <div>
                    {/* Pass Title */}
                    <div className="text-base font-bold text-slate-900 tracking-tight">
                      {pass.name}
                    </div>

                    {/* Sub-badge description */}
                    <div className="inline-block mt-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
                      {pass.validTag}
                    </div>
                  </div>
                </div>

                {/* Right: Price */}
                <div className="text-2xl font-bold text-slate-800 tracking-tight pr-1">
                  {pass.formattedPrice}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Bottom Buy Now Action Button */}
      <div className="px-5 mt-7">
        <button
          onClick={() => onBuyPass(selectedPass)}
          className="w-full py-3.5 rounded-xl bg-[#0077FF] hover:bg-blue-600 active:scale-[0.99] text-white font-bold text-base shadow-[0_6px_20px_rgba(0,119,255,0.25)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span className="text-sm">★</span>
          <span>Buy Now</span>
        </button>
      </div>
    </div>
  );
};
