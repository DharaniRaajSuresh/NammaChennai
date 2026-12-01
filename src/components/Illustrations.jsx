import React from 'react';

// 3D Perspective Bus illustration (matching the white/grey bus in ChennaiOne)
export const BusIllustration = ({ className = "w-16 h-12" }) => (
  <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      {/* Drop shadow */}
      <filter id="busShadow" x="0" y="55" width="120" height="35" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="4" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.1   0 0 0 0 0.1   0 0 0 0 0.1   0 0 0 0.18 0"/>
      </filter>
      {/* Gradients */}
      <linearGradient id="busBodySide" x1="20" y1="20" x2="105" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F8FAFC" />
        <stop offset="0.6" stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="busFront" x1="12" y1="28" x2="36" y2="68" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="busRoof" x1="25" y1="12" x2="95" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#F1F5F9" />
      </linearGradient>
      <linearGradient id="busGlass" x1="25" y1="25" x2="40" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#475569" />
        <stop offset="1" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id="busSideGlass" x1="40" y1="26" x2="95" y2="42" gradientUnits="userSpaceOnUse">
        <stop stopColor="#64748B" />
        <stop offset="1" stopColor="#334155" />
      </linearGradient>
    </defs>

    {/* Soft ground shadow */}
    <ellipse cx="60" cy="74" rx="46" ry="10" fill="#94A3B8" opacity="0.35" filter="url(#busShadow)" />

    {/* Rear / far wheel */}
    <circle cx="85" cy="65" r="9" fill="#1E293B" />
    <circle cx="85" cy="65" r="5" fill="#94A3B8" />

    {/* Bus Side Body */}
    <polygon points="35,30 98,24 98,62 35,66" fill="url(#busBodySide)" />

    {/* Bus Front Body */}
    <polygon points="16,40 35,30 35,66 18,63" fill="url(#busFront)" />

    {/* Bus Roof */}
    <polygon points="26,22 88,18 98,24 35,30" fill="url(#busRoof)" />

    {/* Front Windshield */}
    <polygon points="19,41 33,33 33,48 19,53" fill="url(#busGlass)" />
    {/* Windshield Reflection */}
    <polygon points="21,43 27,37 25,48 20,50" fill="#FFFFFF" opacity="0.25" />

    {/* Front Destination Display (Electronic Board) */}
    <polygon points="21,35 32,31 32,35 21,39" fill="#0F172A" />
    <polygon points="22,36 31,32 31,34 22,38" fill="#F59E0B" opacity="0.8" />

    {/* Front Headlights */}
    <ellipse cx="19" cy="57" rx="2" ry="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.5" />
    <ellipse cx="27" cy="61" rx="2" ry="2.5" fill="#FEF08A" />

    {/* Side Windows with subtle pillars */}
    <polygon points="38,32 50,31 50,44 38,46" fill="url(#busSideGlass)" />
    <polygon points="53,30.8 65,29.8 65,43 53,44.5" fill="url(#busSideGlass)" />
    <polygon points="68,29.6 80,28.6 80,42 68,43.5" fill="url(#busSideGlass)" />
    <polygon points="83,28.4 95,27.4 95,41 83,42.5" fill="url(#busSideGlass)" />

    {/* Window Glare sheen */}
    <polygon points="40,32 85,28 88,33 42,38" fill="#FFFFFF" opacity="0.2" />

    {/* Side accent stripe (Chennai MTC Red / Navy accent) */}
    <polygon points="35,53 98,49 98,52 35,56" fill="#0284C7" opacity="0.8" />
    <polygon points="35,56.5 98,52.5 98,54 35,58" fill="#E11D48" opacity="0.8" />

    {/* Wheels in front perspective */}
    {/* Front Wheel */}
    <g>
      <circle cx="34" cy="67" r="9.5" fill="#1E293B" />
      <circle cx="34" cy="67" r="6" fill="#64748B" />
      <circle cx="34" cy="67" r="3.5" fill="#CBD5E1" />
    </g>
    {/* Back Wheel */}
    <g>
      <circle cx="82" cy="63" r="9.5" fill="#1E293B" />
      <circle cx="82" cy="63" r="6" fill="#64748B" />
      <circle cx="82" cy="63" r="3.5" fill="#CBD5E1" />
    </g>
  </svg>
);

// 3D Aerodynamic Metro Train (Chennai Metro style)
export const MetroIllustration = ({ className = "w-16 h-12" }) => (
  <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <ellipse id="metroShadow" cx="60" cy="74" rx="48" ry="8" fill="#64748B" opacity="0.25" />
      <linearGradient id="metroBody" x1="10" y1="20" x2="105" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="0.7" stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="metroVisor" x1="12" y1="30" x2="40" y2="55" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1E293B" />
        <stop offset="1" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    <use href="#metroShadow" />

    {/* Aerodynamic Train Nose */}
    <path d="M12,58 C10,50 18,36 30,30 L98,18 L98,58 L36,65 Z" fill="url(#metroBody)" />
    
    {/* Roof curves */}
    <path d="M28,30 C35,24 55,20 98,18 L94,22 L32,32 Z" fill="#F8FAFC" />

    {/* Sleek Black Cockpit Mask & Windshield */}
    <path d="M14,54 C13,46 20,35 28,31 L38,36 L38,55 L22,60 Z" fill="#0F172A" />
    <path d="M18,48 C18,42 24,35 30,33 L34,36 L34,48 L22,52 Z" fill="url(#metroVisor)" />

    {/* LED Headlights */}
    <circle cx="21" cy="58" r="2.5" fill="#38BDF8" />
    <line x1="21" y1="58" x2="16" y2="60" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />

    {/* Side Passenger Windows */}
    <rect x="44" y="32" width="16" height="13" rx="2" fill="#0F172A" transform="skewY(-4)" />
    <rect x="64" y="30.5" width="16" height="13" rx="2" fill="#0F172A" transform="skewY(-4)" />
    <rect x="84" y="29" width="12" height="13" rx="2" fill="#0F172A" transform="skewY(-4)" />

    {/* Metro Livery Stripe (Cyan & Blue Chennai Metro line) */}
    <path d="M18,60 L98,54 L98,57 L24,62 Z" fill="#0284C7" />
    <path d="M22,62 L98,57 L98,59 L26,63 Z" fill="#10B981" />

    {/* Bogie Wheels undercarriage */}
    <rect x="42" y="64" width="18" height="6" rx="2" fill="#334155" />
    <circle cx="46" cy="69" r="4" fill="#0F172A" />
    <circle cx="56" cy="69" r="4" fill="#0F172A" />
    <rect x="76" y="62" width="18" height="6" rx="2" fill="#334155" />
    <circle cx="80" cy="67" r="4" fill="#0F172A" />
    <circle cx="90" cy="67" r="4" fill="#0F172A" />
  </svg>
);

// 3D Suburban Train (EMU Train)
export const TrainIllustration = ({ className = "w-16 h-12" }) => (
  <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="60" cy="74" rx="46" ry="8" fill="#64748B" opacity="0.25" />
    
    {/* Train Front & Body */}
    <polygon points="14,64 36,66 36,28 16,36" fill="#F8FAFC" />
    <polygon points="36,66 98,61 98,22 36,28" fill="#E2E8F0" />
    <polygon points="16,36 36,28 98,22 78,17" fill="#CBD5E1" />

    {/* Suburban train green/maroon stripe */}
    <polygon points="14,56 36,58 36,62 14,60" fill="#15803D" />
    <polygon points="36,58 98,53 98,57 36,62" fill="#15803D" />

    {/* Front Windows */}
    <polygon points="18,40 32,35 32,48 18,52" fill="#1E293B" />
    <line x1="25" y1="37" x2="25" y2="50" stroke="#CBD5E1" strokeWidth="1" />

    {/* Front Headlights */}
    <circle cx="21" cy="57" r="2.5" fill="#FBBF24" />
    <circle cx="29" cy="59" r="2.5" fill="#FBBF24" />

    {/* Side Passenger barred windows (Iconic Chennai EMU style) */}
    <rect x="42" y="32" width="14" height="15" rx="2" fill="#1E293B" transform="skewY(-3)" />
    <rect x="60" y="31" width="14" height="15" rx="2" fill="#1E293B" transform="skewY(-3)" />
    <rect x="78" y="30" width="14" height="15" rx="2" fill="#1E293B" transform="skewY(-3)" />
    
    {/* Window grills */}
    <line x1="45" y1="39" x2="53" y2="39" stroke="#94A3B8" strokeWidth="1" />
    <line x1="63" y1="38" x2="71" y2="38" stroke="#94A3B8" strokeWidth="1" />
    <line x1="81" y1="37" x2="89" y2="37" stroke="#94A3B8" strokeWidth="1" />

    {/* Wheels */}
    <circle cx="44" cy="69" r="5" fill="#0F172A" />
    <circle cx="56" cy="68" r="5" fill="#0F172A" />
    <circle cx="80" cy="66" r="5" fill="#0F172A" />
    <circle cx="92" cy="65" r="5" fill="#0F172A" />
  </svg>
);

// 3D Auto Rickshaw (Yellow & Green Chennai Auto)
export const AutoIllustration = ({ className = "w-16 h-12" }) => (
  <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="60" cy="74" rx="42" ry="7" fill="#64748B" opacity="0.3" />

    {/* Yellow Roof hood */}
    <path d="M22,42 C20,32 30,22 55,20 C76,20 94,26 94,36 L92,44 L25,48 Z" fill="#FACC15" />
    <path d="M24,42 C30,30 50,22 75,22 C88,22 92,26 92,34" stroke="#EAB308" strokeWidth="2" fill="none" />

    {/* Green lower metal body (Classic Chennai CNG/Auto look) */}
    <path d="M25,48 L92,44 L92,62 L32,65 Z" fill="#15803D" />

    {/* Front windshield & frame */}
    <polygon points="26,46 36,32 50,31 46,47" fill="#0F172A" opacity="0.8" />
    <polygon points="28,45 37,33 46,33 44,46" fill="#38BDF8" opacity="0.4" />

    {/* Front Wheel Single */}
    <circle cx="28" cy="68" r="7.5" fill="#0F172A" />
    <circle cx="28" cy="68" r="4.5" fill="#94A3B8" />

    {/* Rear Dual Wheels */}
    <circle cx="78" cy="66" r="8" fill="#0F172A" />
    <circle cx="78" cy="66" r="5" fill="#64748B" />

    {/* Headlight single chrome */}
    <circle cx="20" cy="54" r="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
    <circle cx="20" cy="54" r="1.5" fill="#FEF08A" />

    {/* Black passenger interior */}
    <rect x="52" y="38" width="34" height="15" rx="2" fill="#0F172A" />
    <rect x="68" y="42" width="16" height="10" rx="1" fill="#475569" />
  </svg>
);

// Gold MTC Pass Medallion (for 1000 Pass)
export const GoldMedallion = ({ className = "w-16 h-16" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <radialGradient id="goldRadial" cx="40%" cy="35%" r="65%">
        <stop stopColor="#FFF3B0" />
        <stop offset="0.45" stopColor="#E5B239" />
        <stop offset="0.85" stopColor="#A77408" />
        <stop offset="1" stopColor="#784E04" />
      </radialGradient>
      <linearGradient id="goldRim" x1="0" y1="0" x2="100" y2="100">
        <stop stopColor="#FFEAA7" />
        <stop offset="0.5" stopColor="#D4A017" />
        <stop offset="1" stopColor="#8C5C00" />
      </linearGradient>
      <filter id="medallionDrop" x="0" y="0" width="100" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#784E04" floodOpacity="0.3" />
      </filter>
    </defs>
    <rect x="10" y="10" width="80" height="80" rx="18" fill="url(#goldRim)" filter="url(#medallionDrop)" />
    <rect x="14" y="14" width="72" height="72" rx="15" fill="url(#goldRadial)" />
    <circle cx="50" cy="50" r="26" stroke="#FFEAA7" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.8" />
    <circle cx="50" cy="50" r="22" fill="#8C5C00" opacity="0.3" />
    <circle cx="50" cy="50" r="21" stroke="#FEE580" strokeWidth="1.5" />
    <text x="50" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="1">MTC</text>
  </svg>
);

// Silver MTC Pass Medallion (for 2000 Pass)
export const SilverMedallion = ({ className = "w-16 h-16" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <radialGradient id="silverRadial" cx="40%" cy="35%" r="65%">
        <stop stopColor="#FFFFFF" />
        <stop offset="0.45" stopColor="#E2E8F0" />
        <stop offset="0.85" stopColor="#94A3B8" />
        <stop offset="1" stopColor="#475569" />
      </radialGradient>
      <linearGradient id="silverRim" x1="0" y1="0" x2="100" y2="100">
        <stop stopColor="#F8FAFC" />
        <stop offset="0.5" stopColor="#CBD5E1" />
        <stop offset="1" stopColor="#64748B" />
      </linearGradient>
    </defs>
    <rect x="10" y="10" width="80" height="80" rx="18" fill="url(#silverRim)" />
    <rect x="14" y="14" width="72" height="72" rx="15" fill="url(#silverRadial)" />
    <circle cx="50" cy="50" r="26" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.8" />
    <circle cx="50" cy="50" r="22" fill="#334155" opacity="0.25" />
    <circle cx="50" cy="50" r="21" stroke="#E2E8F0" strokeWidth="1.5" />
    <text x="50" y="55" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="1">MTC</text>
  </svg>
);

// Metro Banner Illustrated Component (Matches the yellow discount banner)
export const MetroDiscountBanner = ({ onBookClick }) => (
  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFE100] via-[#FEDB00] to-[#F59E0B] p-4 shadow-sm text-slate-900 select-none">
    {/* Blue Price Callout Ribbon */}
    <div className="flex items-center gap-2 mb-1.5">
      <div className="inline-flex items-center gap-1.5 bg-[#1D4ED8] text-white text-xs font-black px-2.5 py-1 rounded-md shadow-sm">
        <span className="line-through text-red-300 opacity-90 font-semibold text-[11px]">₹16</span>
        <span className="text-white text-sm">→ ₹11</span>
      </div>
      <div className="inline-flex items-center gap-1 bg-[#FEF08A] text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
        Yellow Line
      </div>
    </div>

    {/* Bold Headline */}
    <div className="pr-24">
      <h3 className="text-xl font-black tracking-tight text-slate-950 leading-tight">
        Get 30% OFF
      </h3>
      <p className="text-sm font-bold text-slate-900 -mt-0.5">
        on Metro Tickets
      </p>
    </div>

    {/* Station badge */}
    <div className="mt-2.5 inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1 rounded-full text-[10px] font-medium text-slate-700 shadow-xs border border-white">
      <span className="text-amber-500 font-bold">🚊</span>
      <span>Valid only at <strong className="text-slate-900 font-semibold">Yellow Line Metro Stations</strong></span>
    </div>

    <div className="mt-2 text-[9px] text-slate-700/80 font-medium">
      *T&C Apply
    </div>

    {/* Right side Illustrated Yellow Train & Phone Ticket */}
    <div className="absolute -right-2 top-2 w-36 h-32 pointer-events-none">
      <svg viewBox="0 0 160 140" fill="none" className="w-full h-full">
        {/* Modern Metro Yellow Station Canopy beams */}
        <polygon points="40,20 160,0 160,40 40,50" fill="#F59E0B" opacity="0.4" />
        <line x1="80" y1="20" x2="80" y2="80" stroke="#B45309" strokeWidth="2" opacity="0.3" />
        <line x1="120" y1="15" x2="120" y2="80" stroke="#B45309" strokeWidth="2" opacity="0.3" />

        {/* Yellow Train Body */}
        <path d="M45,75 C45,55 60,45 85,42 L160,35 L160,95 L75,100 Z" fill="#F8FAFC" />
        <path d="M50,75 L80,72 L80,95 L55,98 Z" fill="#EAB308" />
        <path d="M45,70 C45,58 55,50 75,46 L82,50 L80,72 L50,74 Z" fill="#0F172A" />
        {/* Cockpit cyan tint */}
        <path d="M48,68 C48,60 55,52 70,48 L76,52 L75,68 L52,70 Z" fill="#38BDF8" opacity="0.7" />
        
        {/* Metro Train Yellow Line livery stripe */}
        <polygon points="50,90 160,82 160,88 55,95" fill="#EAB308" />

        {/* Smartphone mockup overlay showing ticket */}
        <g transform="translate(75, 42) scale(0.68)">
          <rect x="0" y="0" width="85" height="135" rx="12" fill="#0F172A" stroke="#475569" strokeWidth="3" />
          <rect x="4" y="4" width="77" height="127" rx="9" fill="#FFFFFF" />
          <circle cx="42" cy="10" r="3" fill="#0F172A" />
          
          {/* Ticket preview inside phone */}
          <rect x="8" y="24" width="69" height="96" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <circle cx="20" cy="40" r="5" fill="#DC2626" />
          <text x="30" y="43" fontSize="8" fontWeight="bold" fill="#0F172A">CUMTA UPI</text>
          <text x="65" y="43" fontSize="8" fontWeight="bold" fill="#0F172A">₹11</text>
          
          {/* Mini QR code pattern */}
          <rect x="22" y="52" width="40" height="40" rx="3" fill="#0F172A" />
          <rect x="26" y="56" width="12" height="12" fill="#FFFFFF" />
          <rect x="29" y="59" width="6" height="6" fill="#0F172A" />
          <rect x="46" y="56" width="12" height="12" fill="#FFFFFF" />
          <rect x="49" y="59" width="6" height="6" fill="#0F172A" />
          <rect x="26" y="74" width="12" height="12" fill="#FFFFFF" />

          {/* GET TICKET blue button */}
          <rect x="12" y="98" width="61" height="16" rx="4" fill="#2563EB" />
          <text x="42" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">GET TICKET</text>
        </g>
      </svg>
    </div>
  </div>
);

// Map Header Graphic with roads, trees and Google mark
export const MapHeaderBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
    <svg viewBox="0 0 400 240" preserveAspectRatio="none" className="w-full h-full opacity-90">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#CFFAFE" />
          <stop offset="0.6" stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="treeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#34D399" stopOpacity="0.8" />
          <stop offset="1" stopColor="#059669" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Sky / subtle map base */}
      <rect width="400" height="240" fill="url(#skyGrad)" />

      {/* Stylized Google Map roads */}
      <path d="M-20,60 Q120,40 180,90 T350,110 T420,130" stroke="#FFFFFF" strokeWidth="12" fill="none" opacity="0.85" />
      <path d="M-20,60 Q120,40 180,90 T350,110 T420,130" stroke="#FDE68A" strokeWidth="6" fill="none" opacity="0.9" />

      {/* Secondary roads */}
      <path d="M220,-20 L240,160 L140,240" stroke="#FFFFFF" strokeWidth="8" fill="none" opacity="0.8" />
      <path d="M60,-20 L90,140 L30,240" stroke="#FFFFFF" strokeWidth="6" fill="none" opacity="0.7" />
      <path d="M310,20 Q290,120 420,180" stroke="#FFFFFF" strokeWidth="6" fill="none" opacity="0.7" />

      {/* Highway Shield 179B */}
      <g transform="translate(290, 68)">
        <rect x="0" y="0" width="36" height="20" rx="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
        <text x="18" y="14" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#713F12" fontFamily="sans-serif">179B</text>
      </g>

      {/* Organic Green Foliage / Canopy tree layers along the bottom */}
      <path d="M-20,240 C20,180 70,210 110,195 C160,180 200,215 250,190 C300,175 350,210 420,190 L420,240 Z" fill="url(#treeGrad)" />
      <path d="M-10,240 C40,200 90,225 150,210 C210,195 270,225 330,205 C380,195 400,215 420,240 Z" fill="#10B981" opacity="0.75" />
      
      {/* Subtle building silhouettes */}
      <rect x="35" y="175" width="20" height="25" rx="2" fill="#A7F3D0" opacity="0.6" />
      <rect x="60" y="165" width="28" height="35" rx="2" fill="#6EE7B7" opacity="0.5" />
      <rect x="320" y="170" width="24" height="30" rx="2" fill="#A7F3D0" opacity="0.6" />
    </svg>

    {/* Google watermark (as in the screenshot top-left) */}
    <div className="absolute top-14 left-4 text-slate-400/80 font-bold tracking-tight text-lg select-none pointer-events-none drop-shadow-xs font-sans">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </div>
  </div>
);
