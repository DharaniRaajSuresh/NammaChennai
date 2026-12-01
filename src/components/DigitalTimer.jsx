import React from 'react';

// 7-Segment LCD Digital Display for Active Ticket Timer: 02:58:51
export const DigitalTimer = ({ hours = "02", minutes = "58", seconds = "51" }) => {
  return (
    <div className="flex items-center justify-center gap-1.5 font-mono select-none py-0.5">
      <span className="text-3xl font-black tracking-widest text-[#0F172A] drop-shadow-2xs">
        {hours}
      </span>
      <span className="text-2xl font-black text-[#0F172A] opacity-80 animate-pulse">:</span>
      <span className="text-3xl font-black tracking-widest text-[#0F172A] drop-shadow-2xs">
        {minutes}
      </span>
      <span className="text-2xl font-black text-[#0F172A] opacity-80 animate-pulse">:</span>
      <span className="text-3xl font-black tracking-widest text-[#0F172A] drop-shadow-2xs">
        {seconds}
      </span>
    </div>
  );
};
