import React from 'react';

// Cute 3D Pink City Bus (matches screenshot media_1792685213097_f57b58cb.png)
export const PinkBusIllustration = ({ className = "w-20 h-16" }) => (
  <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      {/* Soft ground shadow */}
      <ellipse id="pinkBusShadow" cx="62" cy="85" rx="42" ry="7" fill="#F43F5E" opacity="0.25" />
      
      {/* Pink Body Gradients */}
      <linearGradient id="pinkFront" x1="15" y1="35" x2="45" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDA4AF" />
        <stop offset="1" stopColor="#F43F5E" />
      </linearGradient>

      <linearGradient id="pinkSide" x1="40" y1="30" x2="105" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FB7185" />
        <stop offset="0.6" stopColor="#E11D48" />
        <stop offset="1" stopColor="#BE123C" />
      </linearGradient>

      <linearGradient id="pinkRoof" x1="25" y1="18" x2="95" y2="35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE4E6" />
        <stop offset="1" stopColor="#FDA4AF" />
      </linearGradient>

      {/* Dark Windshield */}
      <linearGradient id="pinkGlass" x1="20" y1="40" x2="42" y2="58" gradientUnits="userSpaceOnUse">
        <stop stopColor="#334155" />
        <stop offset="1" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    <use href="#pinkBusShadow" />

    {/* Far rear wheel shadow */}
    <circle cx="88" cy="74" r="8" fill="#1E293B" opacity="0.7" />

    {/* 3D Side Body */}
    <path d="M42,32 L100,24 C104,24 106,26 106,30 L106,68 C106,72 103,75 99,75 L42,79 Z" fill="url(#pinkSide)" />

    {/* 3D Front Body (Curved & Cute) */}
    <path d="M22,46 C18,48 18,52 18,58 L18,72 C18,76 22,78 28,78 L42,79 L42,32 L28,34 C24,35 22,39 22,46 Z" fill="url(#pinkFront)" />

    {/* 3D Roof */}
    <path d="M28,34 L42,32 L100,24 C96,20 90,18 80,18 L38,20 C32,20 28,24 28,34 Z" fill="url(#pinkRoof)" />

    {/* Front Windshield */}
    <path d="M22,46 C21,50 21,54 21,58 L38,57 L38,38 L27,39 C24,40 22,42 22,46 Z" fill="url(#pinkGlass)" />
    {/* Windshield Reflection Sheen */}
    <path d="M24,47 L30,41 L27,55 L23,54 Z" fill="#FFFFFF" opacity="0.2" />

    {/* Side Passenger Windows */}
    <rect x="46" y="34" width="16" height="18" rx="3" fill="#0F172A" transform="skewY(-4)" />
    <rect x="66" y="32.5" width="16" height="18" rx="3" fill="#0F172A" transform="skewY(-4)" />
    <rect x="86" y="31" width="14" height="18" rx="3" fill="#0F172A" transform="skewY(-4)" />

    {/* Side window reflection bar */}
    <line x1="48" y1="38" x2="98" y2="34" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />

    {/* Front Headlight */}
    <circle cx="22" cy="69" r="3" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="0.5" />
    <circle cx="35" cy="72" r="2.5" fill="#FEF08A" />

    {/* Front perspective Wheels */}
    {/* Near Wheel */}
    <g>
      <circle cx="92" cy="76" r="9.5" fill="#0F172A" />
      <circle cx="92" cy="76" r="6" fill="#64748B" />
      <circle cx="92" cy="76" r="3.5" fill="#E2E8F0" />
      <circle cx="92" cy="76" r="1.5" fill="#BE123C" />
    </g>

    {/* Subtle lower accent line */}
    <path d="M42,74 L106,66" stroke="#9F1239" strokeWidth="2" opacity="0.6" />
  </svg>
);

// ChennaiOne circular '( 1' branding badge & watermark
export const ChennaiOneLogo = ({ className = "w-10 h-10", variant = "colored" }) => {
  if (variant === "watermark") {
    return (
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <circle cx="50" cy="50" r="42" stroke="#06B6D4" strokeWidth="8" opacity="0.2" />
        <path d="M46,30 L54,24 L54,74" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" fill="none" className={className}>
      {/* Cyan outer arc */}
      <path
        d="M25,50 A35,35 0 1,1 75,50"
        stroke="#06B6D4"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Yellow inner accent */}
      <path
        d="M75,50 A35,35 0 0,1 35,80"
        stroke="#EAB308"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Central '1' numeral */}
      <path
        d="M44,34 L54,26 L54,74"
        stroke="#FFFFFF"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
