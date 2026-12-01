import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export const DynamicTransitQr = ({
  ticketData,
  size = 208,
  className = ""
}) => {
  // Construct dynamic payload string unique to this ticket
  const payload = JSON.stringify({
    org: "MTC_CHENNAI_CUMTA",
    tNo: ticketData.ticketId || "262148154",
    code: ticketData.busCode || "K0022",
    bus: ticketData.busNo || "70",
    src: ticketData.source || "ST. THOMAS MOUNT P.O",
    dst: ticketData.destination || "Alanthur Metro",
    pax: ticketData.passengers || 1,
    fare: ticketData.totalFare || 5,
    ts: ticketData.date + "_" + (ticketData.time || "21:34"),
    salt: (ticketData.ticketId || "262148154").slice(-4)
  });

  return (
    <div className={`relative flex items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-slate-200 ${className}`}>
      {/* Dynamic Procedural QR Code (Vector SVG - zero blur, razor sharp) */}
      <QRCodeSVG
        value={payload}
        size={size}
        level="H" // High error tolerance to cleanly excavate center emblem
        includeMargin={false}
        fgColor="#0F172A"
        bgColor="#FFFFFF"
        imageSettings={{
          src: "/favicon.svg",
          x: undefined,
          y: undefined,
          height: 38,
          width: 38,
          excavate: true, // Cleans out modules beneath the center logo
        }}
      />

      {/* Center Circular Emblem with ( 1 ChennaiOne transit branding */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-200/90 shadow-xs flex items-center justify-center">
          <svg viewBox="0 0 100 100" fill="none" className="w-7 h-7">
            {/* Cyan arc */}
            <path
              d="M30,50 A30,30 0 1,1 70,50"
              stroke="#06B6D4"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Yellow accent */}
            <path
              d="M70,50 A30,30 0 0,1 40,78"
              stroke="#EAB308"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Number 1 in center */}
            <path
              d="M44,36 L54,28 L54,72"
              stroke="#1E293B"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
