"use client";

import React, { useState } from "react";
import Icon from "../Icon";

interface FlowOrderTrackingProps {
  onTriggerNotification?: (title: string, message: string, icon: string) => void;
  onLogEvent?: (event: string) => void;
}

export const FlowOrderTracking: React.FC<FlowOrderTrackingProps> = ({ onTriggerNotification, onLogEvent }) => {
  const [currentStep, setCurrentStep] = useState<number>(2);

  const steps = [
    { title: "Order Placed", time: "09:15 AM", icon: "shopping_bag", desc: "Payment verified" },
    { title: "In Transit", time: "11:30 AM", icon: "local_shipping", desc: "Driver assigned (Courier #402)" },
    { title: "Out for Delivery", time: "01:45 PM", icon: "pin_drop", desc: "Estimated in 12 mins" },
    { title: "Delivered", time: "Pending", icon: "check_circle", desc: "Requires signature" },
  ];

  const handleAdvanceStep = () => {
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, steps.length - 1);
      onLogEvent?.(`Order Progress Advanced: ${steps[next].title}`);
      onTriggerNotification?.("Delivery Update", `${steps[next].title} - ${steps[next].desc}`, "local_shipping");
      return next;
    });
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-white p-4 justify-between select-none">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <Icon name="local_shipping" size={18} className="text-emerald-400" fill />
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wide uppercase text-slate-400">Atrina Logistics</h3>
            <p className="text-sm font-bold text-slate-100">Live Order Tracker</p>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60">
          Order #ATR-992
        </span>
      </div>

      {/* Interactive Map Graphic Preview */}
      <div className="relative h-28 my-2 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px]" />
        {/* Simulated Route Vector */}
        <svg className="absolute inset-0 w-full h-full stroke-emerald-500/50" fill="none" strokeWidth="2" strokeDasharray="4 4">
          <path d="M 20 80 Q 120 20 280 60" />
        </svg>

        {/* Courier Pin Pulsing */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="p-2 rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40 animate-bounce">
            <Icon name="directions_bike" size={16} fill />
          </div>
          <span className="mt-1 px-2 py-0.5 rounded-full bg-slate-950/90 text-[9px] font-mono text-emerald-300 border border-emerald-500/30">
            Courier 1.2 miles away
          </span>
        </div>
      </div>

      {/* Step Tracker Timeline */}
      <div className="flex-1 my-1 overflow-y-auto no-scrollbar space-y-2">
        {steps.map((s, idx) => {
          const isDone = idx <= currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div key={idx} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors ${
                    isDone ? "bg-emerald-500 text-slate-950 font-bold" : "bg-slate-900 text-slate-500 border border-slate-800"
                  } ${isCurrent ? "ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-950" : ""}`}
                >
                  <Icon name={s.icon} size={14} fill={isDone} />
                </div>
                {idx < steps.length - 1 && <div className={`w-0.5 h-6 ${idx < currentStep ? "bg-emerald-500" : "bg-slate-800"}`} />}
              </div>

              <div className="flex-1 pt-0.5">
                <div className="flex justify-between items-baseline">
                  <h4 className={`text-xs font-semibold ${isDone ? "text-white" : "text-slate-500"}`}>{s.title}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">{s.time}</span>
                </div>
                <p className="text-[11px] text-slate-400">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Advance Action Dock */}
      <button
        onClick={handleAdvanceStep}
        disabled={currentStep === steps.length - 1}
        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
      >
        <Icon name="near_me" size={16} />
        <span>{currentStep === steps.length - 1 ? "Order Delivered!" : "Simulate Next Delivery Step"}</span>
      </button>
    </div>
  );
};

export default FlowOrderTracking;
