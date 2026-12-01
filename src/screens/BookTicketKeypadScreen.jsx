import React, { useState } from 'react';
import { ArrowLeft, ScanLine, Delete, Plus, Minus, Check } from 'lucide-react';

export const BookTicketKeypadScreen = ({ onBack, onTicketBooked }) => {
  const [busCode, setBusCode] = useState('');
  const [showFareModal, setShowFareModal] = useState(false);
  
  // Custom user inputs for multiple tickets & price
  const [passengerCount, setPassengerCount] = useState(1);
  const [pricePerTicket, setPricePerTicket] = useState(5);
  const [customBusNumber, setCustomBusNumber] = useState('70');
  const [sourceStop, setSourceStop] = useState('ST. THOMAS MOUNT P.O');
  const [destinationStop, setDestinationStop] = useState('Alanthur Metro');

  const letterKeys = ['I', 'S', 'J', 'K', 'L'];
  const numberKeys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['Clear', '0', 'backspace']
  ];

  const quickCodes = ['K1399', 'J1291', 'K0986'];

  const handleKeyPress = (char) => {
    if (char === 'Clear') {
      setBusCode('');
      return;
    }
    if (char === 'backspace') {
      setBusCode(prev => prev.slice(0, -1));
      return;
    }
    if (busCode.length < 5) {
      setBusCode(prev => prev + char);
    }
  };

  const handleSelectQuick = (code) => {
    setBusCode(code);
  };

  const handleProceedToFare = () => {
    if (busCode.length >= 4) {
      setShowFareModal(true);
    }
  };

  const handleConfirmTicket = () => {
    const totalAmount = passengerCount * pricePerTicket;
    onTicketBooked({
      busCode: busCode || 'K0022',
      busNo: customBusNumber || '70',
      passengers: passengerCount,
      farePerTicket: pricePerTicket,
      totalFare: totalAmount,
      source: sourceStop,
      destination: destinationStop
    });
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-black text-slate-800 select-none overflow-hidden relative">
      
      {/* Top Header: Back button & Scan QR pill matching media_1792689382819_bb452328.png */}
      <div className="pt-4 pb-3 px-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Scan QR pill button */}
        <button
          onClick={() => {
            setBusCode('K0022');
            setShowFareModal(true);
          }}
          className="px-5 py-2.5 rounded-full bg-white shadow-md flex items-center gap-2 text-blue-600 font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
        >
          {/* QR Scanner Reticle icon */}
          <div className="relative w-4 h-4 flex items-center justify-center">
            <div className="w-3.5 h-3.5 border-2 border-blue-600 rounded-2xs"></div>
            <div className="w-1 h-1 bg-blue-600"></div>
          </div>
          <span className="font-bold text-slate-900 tracking-tight">Scan QR</span>
        </button>
      </div>

      {/* Main White Sheet matching screenshot */}
      <div className="mt-auto w-full bg-white rounded-t-[36px] pt-5 px-5 pb-6 flex flex-col shadow-2xl flex-1 max-h-[88vh] overflow-y-auto no-scrollbar">
        
        {/* Top Cards Row: Blue **** Card + Thirukkural Card */}
        <div className="flex items-center gap-3 w-full">
          {/* Left: Blue **** Card */}
          <div className="w-[100px] h-[68px] rounded-xl overflow-hidden shrink-0 shadow-xs border border-blue-100">
            <img
              src="/assets/cards/keypad_blue_card.png"
              alt="MTC Card"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Thiruvalluvar Thirukkural Proverb Card */}
          <div className="flex-1 h-[68px] rounded-xl overflow-hidden shadow-xs border border-slate-200">
            <img
              src="/assets/cards/thirukkural_card.png"
              alt="தெய்வத்தான் ஆகா தெனினும் முயற்சிதன் மெய்வருத்தக் கூலி தரும்"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* 5-Slot Underline Bus Code Input Display */}
        <div className="my-6 flex items-center justify-center gap-3">
          {[0, 1, 2, 3, 4].map((idx) => {
            const char = busCode[idx] || '';
            const isCurrent = busCode.length === idx;
            return (
              <div key={idx} className="flex flex-col items-center">
                <span className="h-9 text-2xl font-black font-mono text-slate-900 flex items-center justify-center">
                  {char}
                </span>
                <div
                  className={`w-11 h-1 rounded-full transition-all ${
                    char
                      ? 'bg-blue-600'
                      : isCurrent
                      ? 'bg-slate-400 animate-pulse'
                      : 'bg-slate-300'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Action Button: Book Bus Ticket >> */}
        <button
          disabled={busCode.length < 4}
          onClick={handleProceedToFare}
          className={`w-full py-3.5 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            busCode.length >= 4
              ? 'bg-[#0066FF] hover:bg-blue-700 text-white shadow-md active:scale-[0.99]'
              : 'bg-[#C7C7CC] text-white cursor-not-allowed opacity-90'
          }`}
        >
          <span>Book Bus Ticket</span>
          <span className="text-lg">››</span>
        </button>

        {/* Quick Suggestion Code Pills: K1399, J1291, K0986 */}
        <div className="flex items-center gap-2.5 my-4 overflow-x-auto no-scrollbar">
          {quickCodes.map((code) => (
            <button
              key={code}
              onClick={() => handleSelectQuick(code)}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:border-blue-400 hover:text-blue-600 shadow-2xs transition-colors cursor-pointer"
            >
              {code}
            </button>
          ))}
        </div>

        {/* Letter Keys Row: [ I ] [ S ] [ J ] [ K ] [ L ] */}
        <div className="flex items-center justify-between gap-2 mb-3">
          {letterKeys.map((letter) => (
            <button
              key={letter}
              onClick={() => handleKeyPress(letter)}
              className="w-14 h-14 rounded-full bg-white border border-slate-200/90 text-slate-800 text-xl font-bold shadow-xs hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Numeric Keypad: 1 to 9, Clear, 0, Backspace */}
        <div className="grid grid-cols-3 gap-y-2 gap-x-6 text-center select-none pt-1">
          {numberKeys.map((row, rIdx) =>
            row.map((key, kIdx) => {
              if (key === 'Clear') {
                return (
                  <button
                    key={`${rIdx}-${kIdx}`}
                    onClick={() => handleKeyPress('Clear')}
                    className="h-13 flex items-center justify-center font-bold text-slate-800 text-base hover:text-red-600 active:scale-95 transition-all cursor-pointer"
                  >
                    Clear
                  </button>
                );
              }
              if (key === 'backspace') {
                return (
                  <button
                    key={`${rIdx}-${kIdx}`}
                    onClick={() => handleKeyPress('backspace')}
                    className="h-13 flex items-center justify-center text-slate-800 hover:text-blue-600 active:scale-95 transition-all cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-slate-700" strokeWidth="2">
                      <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                      <line x1="18" y1="9" x2="12" y2="15" />
                      <line x1="12" y1="9" x2="18" y2="15" />
                    </svg>
                  </button>
                );
              }
              return (
                <button
                  key={`${rIdx}-${kIdx}`}
                  onClick={() => handleKeyPress(key)}
                  className="h-13 flex items-center justify-center text-3xl font-bold text-slate-800 active:scale-95 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer"
                >
                  {key}
                </button>
              );
            })
          )}
        </div>

      </div>

      {/* Multiple Tickets & Custom Price Modal Sheet */}
      {showFareModal && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="mt-auto w-full max-w-[430px] mx-auto bg-white rounded-t-3xl p-5 shadow-2xl flex flex-col space-y-4 animate-slideUp">
            
            {/* Modal Handle */}
            <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto"></div>

            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">Custom Ticket Booking</h3>
                <p className="text-xs text-slate-500">Bus Code: <strong className="text-blue-600">{busCode || 'K0022'}</strong></p>
              </div>
              <button
                onClick={() => setShowFareModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Bus Number Input */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Bus Number / Route:</span>
              <input
                type="text"
                value={customBusNumber}
                onChange={(e) => setCustomBusNumber(e.target.value.toUpperCase())}
                placeholder="e.g. 70, 52C"
                className="w-28 text-center font-bold text-sm bg-white border border-slate-300 rounded-xl py-1.5 focus:outline-hidden focus:border-blue-600"
              />
            </div>

            {/* Multiple Tickets / Passenger Count Selector */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-800 block">Number of Passengers / Tickets:</span>
                <span className="text-[11px] text-slate-500">Take multiple tickets at once</span>
              </div>
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-2 py-1 rounded-xl">
                <button
                  disabled={passengerCount <= 1}
                  onClick={() => setPassengerCount(prev => Math.max(1, prev - 1))}
                  className="w-7 h-7 rounded-lg bg-slate-100 disabled:opacity-40 flex items-center justify-center text-slate-700 font-bold cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center font-black text-base text-slate-900">{passengerCount}</span>
                <button
                  disabled={passengerCount >= 10}
                  onClick={() => setPassengerCount(prev => prev + 1)}
                  className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Price Per Ticket (User can enter price themselves!) */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Price Per Ticket:</span>
                  <span className="text-[11px] text-slate-500">Enter custom fare or pick quick fare</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-base font-bold text-slate-900">₹</span>
                  <input
                    type="number"
                    value={pricePerTicket}
                    onChange={(e) => setPricePerTicket(Math.max(1, Number(e.target.value)))}
                    className="w-20 text-center font-black text-lg bg-white border border-slate-300 rounded-xl py-1 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Quick Fare Pills */}
              <div className="flex gap-2">
                {[5, 10, 15, 20, 25, 30].map((f) => (
                  <button
                    key={f}
                    onClick={() => setPricePerTicket(f)}
                    className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      pricePerTicket === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    ₹{f}
                  </button>
                ))}
              </div>
            </div>

            {/* Total Fare Summary */}
            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Total Amount:</span>
                <span className="text-[11px] text-slate-500">{passengerCount} Ticket{passengerCount > 1 ? 's' : ''} × ₹{pricePerTicket}</span>
              </div>
              <span className="text-2xl font-black text-blue-700">₹ {passengerCount * pricePerTicket}</span>
            </div>

            {/* Confirm & Activate Ticket Button */}
            <button
              onClick={handleConfirmTicket}
              className="w-full py-4 rounded-2xl bg-[#0066FF] hover:bg-blue-700 active:scale-[0.99] text-white font-black text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-5 h-5 stroke-[3]" />
              <span>Confirm & Activate {passengerCount} Ticket{passengerCount > 1 ? 's' : ''}</span>
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
