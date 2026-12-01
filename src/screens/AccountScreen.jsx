import React from 'react';
import { 
  ArrowLeft, 
  Heart, 
  SlidersHorizontal, 
  Train, 
  Wallet, 
  Share2, 
  Route, 
  Headphones, 
  ShieldCheck, 
  Info, 
  LogOut, 
  ChevronRight 
} from 'lucide-react';
import { USER_PROFILE } from '../data/transitData';

export const AccountScreen = ({ onBack, onMenuClick }) => {
  const menuGroups = [
    {
      id: 'preferences-group',
      items: [
        { id: 'favourites', label: 'Favourites', icon: <Heart className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'preferences', label: 'Preferences', icon: <SlidersHorizontal className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'transit_pref', label: 'Transit Preferences', icon: <Train className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'payment', label: 'Payment Management', icon: <Wallet className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
      ]
    },
    {
      id: 'support-group',
      items: [
        { id: 'share', label: 'Share with Friends', icon: <Share2 className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'rides', label: 'My Rides', icon: <Route className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'support', label: 'Help and Support', icon: <Headphones className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'safety', label: 'Safety', icon: <ShieldCheck className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
      ]
    },
    {
      id: 'system-group',
      items: [
        { id: 'about', label: 'About Us', icon: <Info className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
        { id: 'logout', label: 'Logout', icon: <LogOut className="w-5 h-5 text-slate-800 stroke-[2.2]" /> },
      ]
    }
  ];

  return (
    <div className="w-full flex-1 flex flex-col bg-[#F8F9FA] pb-24 overflow-y-auto no-scrollbar select-none">
      {/* 1. Circular Back Button matching media_1792683175677_60d21948.png */}
      <div className="pt-4 px-4">
        <button
          onClick={onBack}
          className="w-11 h-11 rounded-full bg-white shadow-xs border border-slate-200/90 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {/* 2. User Profile Summary Header */}
      <div className="px-5 pt-3 pb-6 flex items-center gap-4">
        {/* Red Avatar Circle with "D" */}
        <div className="w-18 h-18 rounded-full bg-[#EA3838] flex items-center justify-center text-white text-3xl font-black shadow-xs shrink-0">
          {USER_PROFILE.initial}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {USER_PROFILE.name}
          </h2>
          <div className="text-sm text-slate-600 font-medium">
            {USER_PROFILE.phone}
          </div>
          <button
            onClick={() => onMenuClick && onMenuClick('profile')}
            className="text-sm font-semibold text-[#007AFF] hover:underline mt-0.5 inline-block"
          >
            View Profile
          </button>
        </div>
      </div>

      {/* 3. Menu Item Groups matching screenshot cards */}
      <div className="px-4 space-y-4">
        {menuGroups.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100/90 overflow-hidden divide-y divide-slate-100"
          >
            {group.items.map((item) => (
              <div
                key={item.id}
                onClick={() => onMenuClick && onMenuClick(item.id)}
                className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 flex items-center justify-center text-slate-800">
                    {item.icon}
                  </div>
                  <span className="text-base font-semibold text-slate-800">
                    {item.label}
                  </span>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 stroke-[2.5] transition-colors" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
