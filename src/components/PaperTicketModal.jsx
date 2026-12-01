import React from 'react';

export const PaperTicketModal = ({ 
  isOpen, 
  onClose,
  ticketData = {
    busNo: '70',
    passengers: 1,
    farePerTicket: 5,
    totalFare: 5,
    ticketId: '262148154',
    source: 'ST. THOMAS MOUNT P.O',
    destination: 'Alanthur metro',
    date: '10/22/2026',
    time: '21:34'
  }
}) => {
  if (!isOpen) return null;

  const passengers = ticketData.passengers || 1;
  const farePerTicket = Number(ticketData.farePerTicket || 5).toFixed(2);
  const totalFare = Number(ticketData.totalFare || (passengers * farePerTicket)).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3 animate-fadeIn select-none">
      {/* Outer Blue Container matching media_1792685226644_b1c07648.png */}
      <div className="relative w-full max-w-sm bg-[#0077FF] rounded-3xl p-5 shadow-2xl flex flex-col items-center overflow-hidden animate-slideUp">
        
        {/* Header Text */}
        <div className="text-center text-white mb-4 pt-1">
          <h2 className="text-lg font-black tracking-tight leading-snug">
            Your bus ticket for {ticketData.busNo || '70'} bus is ready!
          </h2>
          <p className="text-xs text-blue-100 font-medium mt-1">
            You can view your ticket details below.
          </p>
        </div>

        {/* Realistic Thermal Paper Bus Ticket */}
        <div className="relative w-full bg-[#FFFBEB] text-slate-800 rounded-lg p-5 shadow-lg border border-amber-200/60 overflow-hidden font-mono">
          
          {/* Jagged Serrated Top Edge */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#0077FF]">
            <svg viewBox="0 0 400 10" preserveAspectRatio="none" className="w-full h-full fill-[#FFFBEB]">
              <polygon points="0,10 5,0 10,10 15,0 20,10 25,0 30,10 35,0 40,10 45,0 50,10 55,0 60,10 65,0 70,10 75,0 80,10 85,0 90,10 95,0 100,10 105,0 110,10 115,0 120,10 125,0 130,10 135,0 140,10 145,0 150,10 155,0 160,10 165,0 170,10 175,0 180,10 185,0 190,10 195,0 200,10 205,0 210,10 215,0 220,10 225,0 230,10 235,0 240,10 245,0 250,10 255,0 260,10 265,0 270,10 275,0 280,10 285,0 290,10 295,0 300,10 305,0 310,10 315,0 320,10 325,0 330,10 335,0 340,10 345,0 350,10 355,0 360,10 365,0 370,10 375,0 380,10 385,0 390,10 395,0 400,10" />
            </svg>
          </div>

          {/* Left Watermark Border: MTC, CHENNAI */}
          <div className="absolute left-1 top-4 bottom-4 w-4 overflow-hidden pointer-events-none select-none text-[8px] text-amber-900/15 font-bold uppercase tracking-widest leading-none [writing-mode:vertical-rl] rotate-180">
            MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI
          </div>

          {/* Right Watermark Border: MTC, CHENNAI */}
          <div className="absolute right-1 top-4 bottom-4 w-4 overflow-hidden pointer-events-none select-none text-[8px] text-amber-900/15 font-bold uppercase tracking-widest leading-none [writing-mode:vertical-rl]">
            MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI • MTC, CHENNAI
          </div>

          {/* Center Faint MTC Watermark Seal */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
            <svg viewBox="0 0 160 160" className="w-48 h-48">
              <circle cx="80" cy="80" r="70" stroke="#000000" strokeWidth="8" strokeDasharray="6 6" />
              <circle cx="80" cy="80" r="56" stroke="#000000" strokeWidth="4" />
              <text x="80" y="88" textAnchor="middle" fontSize="30" fontWeight="900" fontFamily="sans-serif">MTC</text>
            </svg>
          </div>

          {/* Content inside thermal ticket */}
          <div className="px-3 pt-3 pb-2 text-center relative z-10">
            {/* Header Tamil */}
            <h3 className="text-base font-black text-slate-900 font-sans tracking-tight">
              மா. போ. க. (சென்னை)
            </h3>
            <p className="text-[12px] font-bold text-slate-800 tracking-wide mt-0.5">
              {ticketData.source || 'ST. THOMAS MOUNT P.O'}
            </p>

            {/* Ticket ID & Timestamp Row */}
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 mt-4 border-b border-dashed border-amber-300/80 pb-2">
              <span>T No: {ticketData.ticketId || '262148154'}</span>
              <span>{ticketData.date || '10/22/2026'}</span>
              <span>{ticketData.time || '21:34'}</span>
            </div>

            {/* Route Stops */}
            <div className="my-5 space-y-1">
              <div className="text-sm font-black text-slate-900 tracking-wider">
                {ticketData.source || 'ST. THOMAS MOUNT P.O'}
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {ticketData.destination || 'Alanthur metro'}
              </div>
            </div>

            {/* Fare Breakdown calculation: Ad: 1 x 5.00 = Rs. 5.00 */}
            <div className="text-xs font-semibold text-slate-700 border-t border-dashed border-amber-300/80 pt-2.5">
              Ad: {passengers} x {farePerTicket} = Rs. {totalFare}
            </div>

            {/* Big Bold Tamil Fare */}
            <div className="my-4">
              <span className="text-3xl font-black text-slate-950 font-sans">
                ரூ. {totalFare}
              </span>
            </div>

            {/* Tamil Regulatory Footer */}
            <div className="text-[10px] font-medium text-slate-600 font-sans leading-relaxed pt-1 border-t border-dashed border-amber-300/80">
              மோட்டார் வாகன விதிகளுக்குட்பட்டது
            </div>
          </div>

          {/* Jagged Serrated Bottom Edge */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#0077FF]">
            <svg viewBox="0 0 400 10" preserveAspectRatio="none" className="w-full h-full fill-[#FFFBEB] transform rotate-180">
              <polygon points="0,10 5,0 10,10 15,0 20,10 25,0 30,10 35,0 40,10 45,0 50,10 55,0 60,10 65,0 70,10 75,0 80,10 85,0 90,10 95,0 100,10 105,0 110,10 115,0 120,10 125,0 130,10 135,0 140,10 145,0 150,10 155,0 160,10 165,0 170,10 175,0 180,10 185,0 190,10 195,0 200,10 205,0 210,10 215,0 220,10 225,0 230,10 235,0 240,10 245,0 250,10 255,0 260,10 265,0 270,10 275,0 280,10 285,0 290,10 295,0 300,10 305,0 310,10 315,0 320,10 325,0 330,10 335,0 340,10 345,0 350,10 355,0 360,10 365,0 370,10 375,0 380,10 385,0 390,10 395,0 400,10" />
            </svg>
          </div>
        </div>

        {/* Go Back Button matching cream styling */}
        <button
          onClick={onClose}
          className="w-full mt-4 py-3.5 rounded-2xl bg-[#FFFBEB] hover:bg-[#FEF3C7] active:scale-[0.99] text-slate-900 font-black text-sm tracking-wide shadow-md transition-all cursor-pointer"
        >
          Go Back
        </button>

      </div>
    </div>
  );
};
