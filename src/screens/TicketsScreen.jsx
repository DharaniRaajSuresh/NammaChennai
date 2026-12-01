import React from 'react';
import { PAST_TICKETS } from '../data/transitData';
import { ArrowDownRight } from 'lucide-react';

export const TicketsScreen = ({ onSelectTicket }) => {
  return (
    <div className="w-full flex-1 flex flex-col bg-[#F8F9FA] pb-24 overflow-y-auto no-scrollbar select-none">
      {/* 1. Centered Header: "Past Tickets" matching media_1792683165334_ae9e073b.png */}
      <div className="pt-6 pb-4 px-4 text-center">
        <h1 className="text-xl font-bold text-slate-700 tracking-tight">
          Past Tickets
        </h1>
      </div>

      {/* 2. Tickets List matching screenshot media_1792683165334_ae9e073b.png */}
      <div className="px-4 space-y-4">
        {PAST_TICKETS.map((ticket) => (
          <div
            key={ticket.id}
            onClick={() => onSelectTicket(ticket)}
            className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100 hover:border-slate-200 transition-all cursor-pointer relative"
          >
            {/* Top Row: Exact 3D Bus Image + Route + Fare */}
            <div className="flex items-center justify-between">
              {/* Left: Exact 3D Bus Image + Destination info */}
              <div className="flex items-center gap-3">
                {/* Real 3D Bus Image from screenshot */}
                <div className="w-16 h-13 shrink-0 flex items-center justify-center">
                  <img
                    src="/assets/cards/ticket_bus_exact.png"
                    alt="Bus"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <div className="flex flex-col">
                  {/* Yellow pill: BUS */}
                  <div className="self-start inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#D97706] font-bold text-[10px] mb-1">
                    <span className="text-[9px]">🚌</span>
                    <span>{ticket.typeBadge}</span>
                  </div>

                  {/* Origin: uppercase, lighter grey font */}
                  <div className="text-[13px] font-bold text-slate-400 tracking-wide uppercase">
                    {ticket.from}
                  </div>

                  {/* Destination: with ↘ arrow, darker slate font */}
                  <div className="flex items-center gap-1 text-[14px] text-slate-700 font-semibold mt-0.5">
                    <ArrowDownRight className="w-3.5 h-3.5 text-slate-400 stroke-[2.5]" />
                    <span>{ticket.to}</span>
                  </div>
                </div>
              </div>

              {/* Right: Price (Large bold grey/slate) */}
              <div className="text-2xl font-bold text-slate-600 tracking-tight pr-1">
                {ticket.formattedFare}
              </div>
            </div>

            {/* Dashed Horizontal Divider */}
            <div className="my-3 border-t border-dashed border-slate-200"></div>

            {/* Bottom Row: Date & Time + Expired Pill Badge */}
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium px-1">
              <div>
                <span>{ticket.date}</span>
                <span className="mx-1.5">•</span>
                <span>{ticket.time}</span>
              </div>

              <div className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 font-medium text-[11px]">
                {ticket.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
