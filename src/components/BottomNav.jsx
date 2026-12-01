import React from 'react';

export const BottomNav = ({ activeTab, onTabChange, onCenterFabClick }) => {
  // Center button config based on current activeTab
  const getCenterButtonConfig = () => {
    switch (activeTab) {
      case 'tickets':
        return {
          label: 'BUS OTP',
          icon: (
            <div className="flex items-center gap-[3px] my-0.5">
              <span className="w-1.5 h-3.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-3.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-3.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-3.5 bg-white rounded-full"></span>
            </div>
          )
        };
      case 'pass':
      case 'account':
        return {
          label: 'BUS QR',
          icon: (
            <div className="relative w-5 h-5 flex items-center justify-center my-0.5">
              <div className="w-4 h-4 border-2 border-white rounded-[2px] flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-2xs"></div>
              </div>
              <span className="absolute -top-0.5 -left-0.5 w-1 h-1 border-t-2 border-l-2 border-white"></span>
              <span className="absolute -top-0.5 -right-0.5 w-1 h-1 border-t-2 border-r-2 border-white"></span>
              <span className="absolute -bottom-0.5 -left-0.5 w-1 h-1 border-b-2 border-l-2 border-white"></span>
              <span className="absolute -bottom-0.5 -right-0.5 w-1 h-1 border-b-2 border-r-2 border-white"></span>
            </div>
          )
        };
      case 'home':
      default:
        return {
          label: 'BUS TICKET',
          icon: (
            <div className="relative flex items-center justify-center my-0.5">
              <svg viewBox="0 0 28 20" fill="none" className="w-6 h-5 stroke-white" strokeWidth="2">
                <rect x="2" y="2" width="24" height="16" rx="3" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="10" cy="10" r="2.5" fill="white" />
                <line x1="18" y1="5" x2="18" y2="15" stroke="white" strokeWidth="2" strokeDasharray="2 2" />
              </svg>
            </div>
          )
        };
    }
  };

  const centerConfig = getCenterButtonConfig();

  return (
    <div className="relative w-full bg-white border-t border-slate-100 shadow-[0_-4px_25px_rgba(0,0,0,0.06)] z-40 select-none pb-1">
      {/* 5 Bottom Nav Items */}
      <div className="flex items-center justify-around h-16 px-2">
        {/* 1. Home Tab */}
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center w-14 transition-colors cursor-pointer ${
            activeTab === 'home' ? 'text-[#E11D48]' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <svg viewBox="0 0 24 24" fill={activeTab === 'home' ? '#E11D48' : '#94A3B8'} className="w-6 h-6">
              <path d="M4 10 L12 4 L20 10 L20 19 C20 19.6 19.6 20 19 20 L5 20 C4.4 20 4 19.6 4 19 Z" />
              <rect x="9" y="13" width="6" height="7" fill={activeTab === 'home' ? '#FFFFFF' : '#F1F5F9'} />
            </svg>
          </div>
          <span className={`text-[10px] mt-1 font-bold ${activeTab === 'home' ? 'text-[#E11D48]' : 'text-slate-500'}`}>
            Home
          </span>
        </button>

        {/* 2. Tickets Tab */}
        <button
          onClick={() => onTabChange('tickets')}
          className={`flex flex-col items-center justify-center w-14 transition-colors cursor-pointer ${
            activeTab === 'tickets' ? 'text-[#E11D48]' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <svg viewBox="0 0 24 24" fill={activeTab === 'tickets' ? '#E11D48' : '#94A3B8'} className="w-6 h-6">
              <rect x="4" y="3" width="16" height="18" rx="2" />
              <circle cx="4" cy="10" r="2" fill="white" />
              <circle cx="20" cy="10" r="2" fill="white" />
              <line x1="4" y1="10" x2="20" y2="10" stroke="white" strokeDasharray="2 2" strokeWidth="1.5" />
            </svg>
          </div>
          <span className={`text-[10px] mt-1 font-bold ${activeTab === 'tickets' ? 'text-[#E11D48]' : 'text-slate-500'}`}>
            Tickets
          </span>
        </button>

        {/* 3. Center Glowing Gradient FAB */}
        <div className="relative -top-5 flex flex-col items-center">
          <button
            onClick={onCenterFabClick}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#4338CA] to-[#6366F1] p-1 flex flex-col items-center justify-center text-white shadow-[0_8px_25px_rgba(37,99,235,0.45)] active:scale-95 transition-transform duration-150 border-2 border-white ring-4 ring-blue-50/50 cursor-pointer"
          >
            {centerConfig.icon}
            <span className="text-[8.5px] font-black tracking-tighter uppercase whitespace-nowrap mt-0.5">
              {centerConfig.label}
            </span>
          </button>
        </div>

        {/* 4. Pass Tab */}
        <button
          onClick={() => onTabChange('pass')}
          className={`flex flex-col items-center justify-center w-14 transition-colors cursor-pointer ${
            activeTab === 'pass' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <svg viewBox="0 0 24 24" fill={activeTab === 'pass' ? '#1E293B' : '#94A3B8'} className="w-6 h-6">
              <path d="M5 8 C5 4 19 4 19 8 L19 19 C19 20.1 18.1 21 17 21 L7 21 C5.9 21 5 20.1 5 19 Z" />
              <circle cx="12" cy="7" r="1.5" fill="white" />
              <rect x="8" y="11" width="8" height="2" rx="1" fill="#FFFFFF" />
            </svg>
          </div>
          <span className={`text-[10px] mt-1 font-bold ${activeTab === 'pass' ? 'text-slate-900' : 'text-slate-500'}`}>
            Pass
          </span>
        </button>

        {/* 5. Account Tab */}
        <button
          onClick={() => onTabChange('account')}
          className={`flex flex-col items-center justify-center w-14 transition-colors cursor-pointer ${
            activeTab === 'account' ? 'text-[#E11D48]' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <svg viewBox="0 0 24 24" fill={activeTab === 'account' ? '#E11D48' : '#94A3B8'} className="w-6 h-6">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span className={`text-[10px] mt-1 font-bold ${activeTab === 'account' ? 'text-[#E11D48]' : 'text-slate-500'}`}>
            Account
          </span>
        </button>
      </div>

      {/* Android Bottom Home Bar Indicator */}
      <div className="w-full flex justify-center pb-1">
        <div className="w-32 h-1 bg-slate-800/80 rounded-full"></div>
      </div>
    </div>
  );
};
