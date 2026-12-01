import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Smartphone, Check, Sparkles } from 'lucide-react';
import { GoldMedallion, SilverMedallion } from './Illustrations';

export const BuyPassModal = ({ pass, isOpen, onClose, onPassPurchased }) => {
  const [paymentStep, setPaymentStep] = useState('select'); // select, processing, success
  const [selectedMethod, setSelectedMethod] = useState('upi');

  if (!isOpen || !pass) return null;

  const handlePay = () => {
    setPaymentStep('processing');
    setTimeout(() => {
      setPaymentStep('success');
    }, 1200);
  };

  const handleFinish = () => {
    if (onPassPurchased) onPassPurchased(pass);
    setPaymentStep('select');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="mt-auto w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-900 text-base">
              {paymentStep === 'success' ? 'Pass Activated!' : 'Buy MTC Monthly Pass'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {paymentStep === 'select' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Pass Summary Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center gap-4">
              <div className="w-16 h-16 shrink-0">
                {pass.badgeColor === 'gold' ? <GoldMedallion /> : <SilverMedallion />}
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-lg">{pass.name}</h4>
                <p className="text-xs text-slate-600 font-medium">{pass.validTag}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-xl font-black text-blue-700">{pass.formattedPrice}</span>
                  <span className="text-xs text-slate-500">/ 30 Days</span>
                </div>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pass Inclusions</div>
              <ul className="space-y-1.5">
                {pass.features?.map((feat, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Method</div>
              
              <div
                onClick={() => setSelectedMethod('upi')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedMethod === 'upi' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                    UPI
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Google Pay / PhonePe / Paytm</div>
                    <div className="text-[11px] text-slate-500">Fast & instant activation</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedMethod === 'upi' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'}`}>
                  {selectedMethod === 'upi' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </div>
              </div>

              <div
                onClick={() => setSelectedMethod('card')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedMethod === 'card' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Credit / Debit Card / Netbanking</div>
                    <div className="text-[11px] text-slate-500">All Indian banks supported</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedMethod === 'card' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'}`}>
                  {selectedMethod === 'card' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </div>
              </div>
            </div>
          </div>
        )}

        {paymentStep === 'processing' && (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
            <div className="w-16 h-16 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
            <h4 className="text-base font-bold text-slate-900">Authorizing Payment...</h4>
            <p className="text-xs text-slate-500">Securely connecting to Tamil Nadu Transport Gateway</p>
          </div>
        )}

        {paymentStep === 'success' && (
          <div className="p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-900">Congratulations!</h4>
              <p className="text-xs text-slate-600 mt-1">
                Your <strong className="text-slate-900">{pass.name}</strong> is now active in your ChennaiOne account for the next 30 days.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 w-full text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Pass ID</span>
                <span className="font-mono font-bold text-slate-900">PASS-CH-2026-9812</span>
              </div>
              <div className="flex justify-between">
                <span>Valid Till</span>
                <span className="font-bold text-slate-900">22 Nov 2026, 11:59 PM</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer Action */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          {paymentStep === 'select' && (
            <button
              onClick={handlePay}
              className="w-full py-3.5 bg-[#0077FF] hover:bg-blue-600 active:scale-[0.99] text-white font-black rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Pay {pass.formattedPrice} Securely</span>
            </button>
          )}

          {paymentStep === 'success' && (
            <button
              onClick={handleFinish}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all shadow-sm"
            >
              Done & View Passes
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
