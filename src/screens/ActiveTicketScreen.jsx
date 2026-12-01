import React, { useState, useEffect } from 'react';
import { ChevronRight, Copy, Check, Ticket } from 'lucide-react';
import { DigitalTimer } from '../components/DigitalTimer';
import { DynamicTransitQr } from '../components/DynamicTransitQr';

export const ActiveTicketScreen = ({ 
  onViewHistory, 
  onShowBusTicket,
  ticketData = {
    busCode: 'K0022',
    busNo: '70',
    type: 'Ordinary',
    passengers: 1,
    farePerTicket: 5,
    totalFare: 5,
    source: 'ST. THOMAS MOUNT P.O',
    destination: 'Alanthur Metro',
    ticketId: '262148154',
    date: '22/10/2026',
    validity: '12:34 AM'
  }
}) => {
  // Live countdown timer matching screenshot 02:58:51
  const [secondsRemaining, setSecondsRemaining] = useState(2 * 3600 + 58 * 60 + 51);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsRemaining / 3600).toString().padStart(2, '0');
  const minutes = Math.floor((secondsRemaining % 3600) / 60).toString().padStart(2, '0');
  const seconds = (secondsRemaining % 60).toString().padStart(2, '0');

  const handleCopyId = () => {
    navigator.clipboard?.writeText(ticketData.ticketId || '262148154');
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-[#121212] pb-24 overflow-y-auto no-scrollbar select-none text-slate-800">
      
      {/* 1. TOP HEADER: "Active Ticket" and "History >" matching media_1792685213097_f57b58cb.png */}
      <div className="pt-3 pb-3 px-5 flex items-center justify-between text-white">
        <h1 className="text-xl font-bold tracking-tight text-white">
          Active Ticket
        </h1>
        <button
          onClick={onViewHistory}
          className="px-3.5 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold text-xs flex items-center gap-0.5 transition-colors backdrop-blur-xs cursor-pointer"
        >
          <span>History</span>
          <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>

      {/* 2. MAIN TICKET CONTAINER (White curved ticket paper with top center notch) */}
      <div className="px-3.5">
        <div className="relative bg-[#FAF9F5] rounded-[32px] pt-5 px-5 pb-6 shadow-2xl border border-slate-200/60 overflow-hidden">
          
          {/* Top Center Ticket Tear-out Concave Notch */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-6 bg-[#121212] rounded-b-full shadow-inner z-20 pointer-events-none"></div>

          {/* Vertical Side Border Watermarks: BUS TICKET */}
          <div className="absolute left-1 top-10 bottom-10 w-3 text-[7px] font-bold text-slate-400/25 tracking-widest [writing-mode:vertical-rl] rotate-180 pointer-events-none select-none">
            BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET
          </div>
          <div className="absolute right-1 top-10 bottom-10 w-3 text-[7px] font-bold text-slate-400/25 tracking-widest [writing-mode:vertical-rl] pointer-events-none select-none">
            BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET • BUS TICKET
          </div>

          {/* Ticket Header */}
          <div className="relative text-center pb-2 pt-1">
            {/* Top Right Cyan ChennaiOne circular logo watermark from real app */}
            <div className="absolute -top-1 right-2 w-16 h-16 pointer-events-none opacity-20">
              <img
                src="/assets/cards/chennaione_logo_exact.png"
                alt="ChennaiOne"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="text-[12px] font-bold tracking-wider text-slate-600 uppercase font-mono">
              MTC CHENNAI
            </div>
            <div className="text-[15px] font-bold text-slate-900 font-sans mt-0.5">
              மா. போ. க. (சென்னை)
            </div>

            {/* Sub-row: 22/10/2026 | 👤 x 1 | ID: 2621... ❐ */}
            <div className="flex items-center justify-center gap-3 text-xs text-slate-600 font-medium mt-3 px-1">
              <span>{ticketData.date || '22/10/2026'}</span>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1 font-semibold text-slate-700">
                <span>👤</span>
                <span>x {ticketData.passengers || 1}</span>
              </div>
              <span className="text-slate-300">|</span>
              <button
                onClick={handleCopyId}
                className="flex items-center gap-1 font-mono text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                title="Copy Ticket ID"
              >
                <span>ID: {ticketData.ticketId?.substring(0, 4) || '2621'}...</span>
                {copiedId ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                )}
              </button>
            </div>
          </div>

          {/* 3. VIVID GREEN COUNTDOWN BOX: "Ticket is valid for" */}
          <div className="w-full my-3 p-3.5 rounded-3xl bg-[#28A745] text-center shadow-[0_4px_15px_rgba(40,167,69,0.3)] select-none">
            <span className="block text-xs font-semibold text-slate-900/90 tracking-tight">
              Ticket is valid for
            </span>
            <DigitalTimer hours={hours} minutes={minutes} seconds={seconds} />
          </div>

          {/* 4. BUS ROUTE & EXACT 3D PINK BUS IMAGE */}
          <div className="flex items-center justify-between pt-1 px-1">
            <div>
              {/* Bus Route Badge */}
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 tracking-tight">
                <span className="w-6 h-6 rounded-md bg-[#FEF08A] text-amber-900 flex items-center justify-center text-xs">
                  🚌
                </span>
                <span>{ticketData.busNo || '70'} | {ticketData.type || 'Ordinary'}</span>
              </div>

              {/* Large Fare */}
              <div className="mt-1 text-3xl font-black text-slate-900 tracking-tight flex items-baseline">
                <span className="text-xl font-bold mr-0.5">₹</span>
                <span>{ticketData.totalFare || 5}</span>
              </div>
            </div>

            {/* Exact 3D Pink Bus Image from Screenshot media_1792685213097_f57b58cb.png */}
            <div className="shrink-0 -mr-2 w-24 h-22 flex items-center justify-center">
              <img
                src="/assets/cards/pink_bus_exact.png"
                alt="Bus"
                className="max-w-full max-h-full object-contain rounded-xl"
              />
            </div>
          </div>

          {/* 5. ACTIVATED TICKET BLUE PILL BADGE */}
          <div className="my-3 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0052CC] via-[#1D4ED8] to-[#1E40AF] p-4 text-white shadow-md flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-100">
                <span className="w-4 h-4 rounded-full bg-white text-blue-700 flex items-center justify-center text-[10px] font-black">
                  ✓
                </span>
                <span>Activated Ticket</span>
              </div>
              <div className="text-3xl font-black font-mono tracking-widest text-white mt-1">
                {ticketData.busCode ? ticketData.busCode.split('').join(' ') : 'K 0 0 2 2'}
              </div>
            </div>

            {/* Right side exact ChennaiOne Gold/Cyan Arc branding */}
            <div className="relative w-16 h-16 shrink-0 -mr-2 flex items-center justify-center">
              <img
                src="/assets/cards/chennaione_logo_exact.png"
                alt="ChennaiOne Emblem"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>

          {/* 6. SOURCE & DESTINATION SECTION */}
          <div className="space-y-3 px-1 pt-1 border-t border-slate-200/80">
            {/* Source */}
            <div>
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                Source
              </div>
              <div className="text-base font-bold text-slate-900 tracking-tight">
                {ticketData.source || 'ST. THOMAS MOUNT P.O'}
              </div>
            </div>

            {/* Destination */}
            <div>
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1">
                <span>↘</span>
                <span>Destination</span>
              </div>
              <div className="text-base font-bold text-slate-900 tracking-tight">
                {ticketData.destination || 'Alanthur Metro'}
              </div>
            </div>

            {/* Board bus notice */}
            <div className="text-xs font-semibold text-slate-500 pt-0.5">
              Board Bus from {ticketData.source || 'ST. THOMAS MOUNT P.O'}
            </div>

            {/* Next Arrival & Validity Row */}
            <div className="flex items-center justify-between pt-1 border-t border-dashed border-slate-200 text-xs">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase">NEXT ARRIVAL</span>
                <span className="font-bold text-slate-700">--</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">VALIDITY</span>
                <span className="text-sm font-bold text-slate-900">{ticketData.validity || '12:34 AM'}</span>
              </div>
            </div>

            {/* Adult Passenger Row */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-bold text-slate-800">
              <span>Adult</span>
              <span>{ticketData.passengers || 1}</span>
            </div>
          </div>

          {/* 7. DYNAMIC RAZOR-SHARP PROCEDURAL QR CODE (Generated freshly for each ticket) */}
          <div className="my-4 flex flex-col items-center justify-center pt-1">
            <DynamicTransitQr
              ticketData={ticketData}
              size={208}
            />
          </div>

          {/* 8. BLUE CTA BUTTON: "Show Bus Ticket" */}
          <button
            onClick={onShowBusTicket}
            className="w-full py-3.5 rounded-2xl bg-[#0066FF] hover:bg-blue-700 active:scale-[0.99] text-white font-bold text-base shadow-[0_4px_15px_rgba(0,102,255,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Ticket className="w-5 h-5 fill-white stroke-none" />
            <span>Show Bus Ticket</span>
          </button>

          {/* 9. TAMIL FOOTER WATERMARK */}
          <div className="mt-4 text-center text-xs text-slate-400 font-sans font-medium">
            பயணம் செய்தமைக்கு நன்றி
          </div>
        </div>
      </div>
    </div>
  );
};
