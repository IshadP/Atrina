"use client";

import React, { useState } from "react";
import Icon from "../Icon";

interface FlowPaymentProps {
  onTriggerNotification?: (title: string, message: string, icon: string) => void;
  onLogEvent?: (event: string) => void;
}

export const FlowPayment: React.FC<FlowPaymentProps> = ({ onTriggerNotification, onLogEvent }) => {
  const [step, setStep] = useState<"card" | "amount" | "auth" | "success">("card");
  const [amount, setAmount] = useState<string>("120.00");
  const [selectedCard, setSelectedCard] = useState<number>(0);

  const cards = [
    { id: 0, name: "Atrina Platinum Card", number: "•••• 8829", balance: "$24,500.00", gradient: "from-indigo-600 via-purple-600 to-pink-600" },
    { id: 1, name: "Metal Black Edition", number: "•••• 3141", balance: "$8,120.50", gradient: "from-slate-900 via-slate-800 to-zinc-900 border border-slate-700" },
    { id: 2, name: "Emerald Cyber Card", number: "•••• 9012", balance: "$3,490.00", gradient: "from-emerald-600 via-teal-700 to-cyan-800" },
  ];

  const handlePay = () => {
    setStep("auth");
    onLogEvent?.("Payment Auth Started: FaceID scan requested");
    setTimeout(() => {
      setStep("success");
      onLogEvent?.(`Payment Success: $${amount} sent to Alex Rivera`);
      onTriggerNotification?.("Payment Sent", `$${amount} to Alex Rivera`, "check_circle");
    }, 1800);
  };

  const handleReset = () => {
    setStep("card");
    setAmount("120.00");
    onLogEvent?.("Payment Flow Reset");
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-white p-4 justify-between select-none">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
            <Icon name="account_balance_wallet" size={18} className="text-indigo-400" fill />
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wide uppercase text-slate-400">Atrina Pay</h3>
            <p className="text-sm font-bold text-slate-100">Quick Transfer</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          title="Reset Flow"
        >
          <Icon name="refresh" size={18} />
        </button>
      </div>

      {/* Main Interactive Body */}
      <div className="flex-1 my-3 flex flex-col justify-center">
        {step === "card" && (
          <div className="space-y-3">
            <p className="text-xs text-slate-400 font-medium">Select Payment Method:</p>
            {/* Card Carousel Stack */}
            <div className="space-y-2">
              {cards.map((card, idx) => (
                <div
                  key={card.id}
                  onClick={() => {
                    setSelectedCard(idx);
                    onLogEvent?.(`Card Selected: ${card.name}`);
                  }}
                  className={`p-3.5 rounded-2xl cursor-pointer transition-all duration-300 bg-gradient-to-r ${card.gradient} relative overflow-hidden shadow-lg ${
                    selectedCard === idx ? "ring-2 ring-indigo-400 scale-[1.02]" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-slate-200 font-medium">{card.name}</p>
                      <p className="text-xs font-mono text-slate-300 tracking-widest mt-1">{card.number}</p>
                    </div>
                    <Icon name="contactless" size={22} className="text-white/80" />
                  </div>
                  <div className="mt-3 flex justify-between items-end">
                    <span className="text-xs font-bold text-white">{card.balance}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-black/30 backdrop-blur-md text-slate-200">
                      Active
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Recipient Quick Card */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white">
                  AR
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Alex Rivera</p>
                  <p className="text-[11px] text-slate-400">alex.rivera@atrina.io</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setStep("amount");
                  onLogEvent?.("Selected Recipient: Alex Rivera");
                }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-500 transition-colors flex items-center gap-1"
              >
                <span>Send</span>
                <Icon name="arrow_forward" size={14} />
              </button>
            </div>
          </div>
        )}

        {step === "amount" && (
          <div className="space-y-4 text-center">
            <p className="text-xs text-slate-400 font-medium">Enter Amount to Send</p>
            <div className="relative flex items-center justify-center">
              <span className="text-3xl font-bold text-indigo-400 mr-1">$</span>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent text-4xl font-extrabold text-white w-40 text-center focus:outline-none border-b border-indigo-500/50 pb-1"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {["50.00", "120.00", "250.00"].map((val) => (
                <button
                  key={val}
                  onClick={() => setAmount(val)}
                  className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    amount === val ? "bg-indigo-600/30 border-indigo-500 text-indigo-300" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setStep("card")}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-800 text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handlePay}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-1.5"
              >
                <Icon name="lock" size={16} />
                <span>Confirm & Pay</span>
              </button>
            </div>
          </div>
        )}

        {step === "auth" && (
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-indigo-500/40 flex items-center justify-center animate-pulse">
                <Icon name="fingerprint" size={48} className="text-indigo-400 animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-white">Verifying Biometrics...</p>
              <p className="text-xs text-slate-400 mt-1">Hold phone facing your eyes</p>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center justify-center space-y-3 py-4 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Icon name="check_circle" size={36} fill />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Transfer Complete!</h4>
              <p className="text-2xl font-extrabold text-emerald-400 mt-1">${amount}</p>
              <p className="text-xs text-slate-400 mt-0.5">Sent to Alex Rivera • Ref #89201</p>
            </div>

            <div className="w-full p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-left text-xs space-y-1.5 mt-2">
              <div className="flex justify-between text-slate-400">
                <span>From</span>
                <span className="text-slate-200 font-medium">{cards[selectedCard].name}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Fee</span>
                <span className="text-emerald-400 font-medium">$0.00 (Instant)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Status</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <Icon name="verified" size={14} fill /> Settled
                </span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors mt-2"
            >
              Done & Return Home
            </button>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="text-[10px] text-center text-slate-500 border-t border-slate-900 pt-2">
        Encrypted with 256-bit Atrina Security Protocol
      </div>
    </div>
  );
};

export default FlowPayment;
