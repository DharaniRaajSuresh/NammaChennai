import React from 'react';
import { X, User, Phone, Mail, MapPin, Calendar, Leaf, Award, Shield } from 'lucide-react';
import { USER_PROFILE } from '../data/transitData';

export const ProfileModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-slate-700" />
            <h3 className="font-bold text-slate-900 text-base">User Profile</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100">
            <div className="w-16 h-16 rounded-full bg-[#EA3838] text-white flex items-center justify-center text-3xl font-black shadow-xs">
              {USER_PROFILE.initial}
            </div>
            <div>
              <h4 className="font-black text-slate-900 text-lg">{USER_PROFILE.name}</h4>
              <p className="text-xs text-slate-600 font-mono">{USER_PROFILE.phone}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-rose-100 text-[#EA3838] text-[10px] font-bold">
                MTC Verified Commuter
              </span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-400 font-semibold block">Total Trips</span>
              <span className="text-lg font-black text-slate-800">{USER_PROFILE.totalTrips}</span>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
              <span className="text-[11px] text-emerald-600 font-semibold block flex items-center justify-center gap-1">
                <Leaf className="w-3 h-3" /> Saved CO2
              </span>
              <span className="text-lg font-black text-emerald-700">{USER_PROFILE.savedCo2}</span>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
              <span className="text-[11px] text-blue-600 font-semibold block">Wallet</span>
              <span className="text-lg font-black text-blue-700">{USER_PROFILE.walletBalance}</span>
            </div>
          </div>

          {/* Details list */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2.5 text-xs">
            <div className="flex justify-between items-center text-slate-600">
              <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-slate-400" /> Email</span>
              <span className="font-semibold text-slate-800">{USER_PROFILE.email}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Primary City</span>
              <span className="font-semibold text-slate-800">{USER_PROFILE.city}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Member Since</span>
              <span className="font-semibold text-slate-800">{USER_PROFILE.memberSince}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl text-sm hover:bg-slate-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
