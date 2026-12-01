import React from 'react';
import { X, CheckCircle2, QrCode, Shield, Download, Share2, Bus, AlertCircle } from 'lucide-react';

export const TicketDetailModal = ({ ticket, isOpen, onClose }) => {
  if (!isOpen || !ticket) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">E-Ticket Summary</h3>
            <p className="text-xs text-slate-500">MTC Metropolitan Transport Corporation</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Digital Ticket Card */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="relative bg-slate-50 rounded-2xl border border-slate-200 p-5 shadow-xs">
            {/* Top row */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 font-bold text-xs flex items-center gap-1">
                  <Bus className="w-3.5 h-3.5" />
                  <span>{ticket.mode}</span>
                </span>
                <span className="text-xs font-semibold text-slate-500">{ticket.busNo}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-xs font-semibold">
                {ticket.status}
              </span>
            </div>

            {/* Route */}
            <div className="py-4 border-b border-dashed border-slate-300">
              <div className="text-xs text-slate-400 font-medium">ORIGIN</div>
              <div className="text-base font-black text-slate-900">{ticket.fullFrom || ticket.from}</div>

              <div className="my-2 flex items-center gap-2">
                <div className="h-4 w-0.5 bg-slate-300 ml-2"></div>
                <span className="text-xs text-slate-400 italic">Direct Journey</span>
              </div>

              <div className="text-xs text-slate-400 font-medium">DESTINATION</div>
              <div className="text-base font-black text-slate-900">{ticket.to}</div>
            </div>

            {/* Fare Breakdown */}
            <div className="py-3 border-b border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Base Fare (1 Passenger)</span>
                <span>{ticket.formattedFare}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>CUMTA Surcharge & GST</span>
                <span>₹ 0.00</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-sm pt-1 border-t border-slate-200">
                <span>Total Amount Paid</span>
                <span>{ticket.formattedFare}</span>
              </div>
            </div>

            {/* Metadata */}
            <div className="pt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
              <div>
                <span className="block text-slate-400">Date & Time</span>
                <span className="font-semibold text-slate-800">{ticket.date} • {ticket.time}</span>
              </div>
              <div>
                <span className="block text-slate-400">Ticket Number</span>
                <span className="font-mono font-semibold text-slate-800">{ticket.ticketNo}</span>
              </div>
              <div>
                <span className="block text-slate-400">Txn ID</span>
                <span className="font-mono text-slate-700">{ticket.txnId}</span>
              </div>
              <div>
                <span className="block text-slate-400">Valid Until</span>
                <span className="text-slate-700">{ticket.validTill}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
          <button
            onClick={() => alert(`Receipt downloaded for ${ticket.ticketNo}`)}
            className="flex-1 py-2.5 px-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
