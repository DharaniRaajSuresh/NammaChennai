import React, { useState, useEffect } from 'react';
import { Bluetooth, Settings } from 'lucide-react';

export const StatusBar = ({ 
  mode = 'live', // 'live' | 'home_fixed' | 'active_fixed'
  isVisible = true,
  dark = false 
}) => {
  const [time, setTime] = useState('9:35 PM');
  const [batteryLevel, setBatteryLevel] = useState(81);
  const [isCharging, setIsCharging] = useState(false);
  const [speed, setSpeed] = useState('115');

  // Real device clock and battery reader
  useEffect(() => {
    if (mode === 'home_fixed') {
      setTime('9:00 PM');
      setBatteryLevel(89);
      setSpeed('371');
      return;
    }

    if (mode === 'active_fixed') {
      setTime('9:35 PM');
      setBatteryLevel(81);
      setSpeed('115');
      return;
    }

    // Live mode: update time every second
    const updateLiveTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateLiveTime();
    const timeInterval = setInterval(updateLiveTime, 1000);

    // Try reading device battery if available (supported in Chrome/Android WebView)
    if (typeof navigator !== 'undefined' && 'getBattery' in navigator) {
      navigator.getBattery().then((battery) => {
        const updateBattery = () => {
          setBatteryLevel(Math.round(battery.level * 100));
          setIsCharging(battery.charging);
        };
        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
      }).catch(() => {
        // Fallback default
        setBatteryLevel(81);
      });
    }

    return () => clearInterval(timeInterval);
  }, [mode]);

  if (!isVisible) return null;

  const textColor = dark ? 'text-slate-900' : 'text-slate-100';
  const subColor = dark ? 'text-slate-500' : 'text-slate-400';
  const borderColor = dark ? 'border-slate-700' : 'border-slate-300';
  const fillColor = dark ? 'bg-slate-900' : 'bg-white';

  return (
    <div className={`w-full px-5 pt-3 pb-1 flex items-center justify-between text-xs font-semibold select-none ${textColor} tracking-tight z-50 transition-colors`}>
      {/* Left: Real-time Clock, Data Speed, Notification Dot */}
      <div className="flex items-center gap-2">
        <span className="font-bold text-[13px] tracking-tight">{time}</span>
        
        {/* Speed indicator */}
        <div className={`flex flex-col text-[8px] leading-[8.5px] font-mono ${subColor} font-medium`}>
          <span>{speed}</span>
          <span>KB/s</span>
        </div>

        {/* Small notification indicator */}
        <div className="w-2 h-2 rounded-full bg-slate-400/80 ml-0.5"></div>

        {/* Small settings icon */}
        <Settings className={`w-3.5 h-3.5 ${subColor} opacity-70`} />
      </div>

      {/* Right: Bluetooth, VoLTE, 5G, Battery Charge */}
      <div className="flex items-center gap-2">
        {/* Bluetooth icon */}
        <Bluetooth className="w-3.5 h-3.5 stroke-[2.2]" />

        {/* VoLTE icon pill */}
        <div className={`border ${borderColor} rounded px-0.5 text-[8px] font-bold leading-none py-0.5 tracking-tighter opacity-90`}>
          VoLTE
        </div>

        {/* Signal Bars & 5G */}
        <div className="flex items-center gap-0.5">
          <div className="flex items-end gap-[1.5px] h-3">
            <span className={`w-0.5 h-1 ${fillColor} rounded-xs`}></span>
            <span className={`w-0.5 h-1.5 ${fillColor} rounded-xs`}></span>
            <span className={`w-0.5 h-2 ${fillColor} rounded-xs`}></span>
            <span className={`w-0.5 h-2.5 ${fillColor} rounded-xs`}></span>
          </div>
          <span className="text-[9px] font-black tracking-tighter ml-0.5">5G</span>
        </div>

        {/* Battery with Real Charge % and visual bar */}
        <div className="flex items-center gap-1">
          <div className={`relative w-5 h-2.5 border-[1.5px] ${borderColor} rounded-xs p-[1px] flex items-center`}>
            <div 
              className={`h-full ${fillColor} rounded-2xs transition-all duration-300`} 
              style={{ width: `${Math.min(100, Math.max(10, batteryLevel))}%` }}
            ></div>
            <div className={`absolute -right-[3px] top-[2px] w-[2px] h-[4px] ${fillColor} rounded-r-xs opacity-80`}></div>
          </div>
          <span className="text-[11px] font-bold">{batteryLevel}%</span>
        </div>
      </div>
    </div>
  );
};
