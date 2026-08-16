"use client";

import React from "react";
import Icon from "./Icon";
import { FlowId } from "./PhoneOS";

interface ControlDeckProps {
  currentFlow: FlowId;
  onNavigate: (flow: FlowId) => void;
  chassisTheme: "titanium" | "obsidian" | "alpine" | "violet";
  onChangeTheme: (theme: "titanium" | "obsidian" | "alpine" | "violet") => void;
  rotationPreset: "front" | "perspective" | "back";
  onChangeRotation: (preset: "front" | "perspective" | "back") => void;
  eventLogs: string[];
  onTriggerNotification: (title: string, message: string, icon: string) => void;
}

export const ControlDeck: React.FC<ControlDeckProps> = ({
  currentFlow,
  onNavigate,
  chassisTheme,
  onChangeTheme,
  rotationPreset,
  onChangeRotation,
  eventLogs,
  onTriggerNotification,
}) => {
  const steps: Array<{ id: FlowId; title: string; desc: string; icon: string }> = [
    { id: "spending_plan", title: "1. Spending Plan", desc: "Habits & interactive coin card", icon: "savings" },
    { id: "home", title: "2. Home & Widgets", desc: "Overview dashboard & app launcher", icon: "home" },
    { id: "payment", title: "3. Fintech Transfer", desc: "Card select & bio-auth flow", icon: "payments" },
    { id: "ai", title: "4. Neural AI Assistant", desc: "Voice waveform & streamed answers", icon: "auto_awesome" },
    { id: "music", title: "5. Spatial Music Studio", desc: "Equalizer, lyrics & playback", icon: "graphic_eq" },
    { id: "camera", title: "6. AR Camera Lens", desc: "Vision shutter & object tags", icon: "photo_camera" },
    { id: "tracking", title: "7. Delivery Tracker", desc: "Live route map & status step", icon: "local_shipping" },
  ];

  const themes: Array<{ id: "titanium" | "obsidian" | "alpine" | "violet"; name: string; color: string }> = [
    { id: "titanium", name: "Natural Titanium", color: "bg-slate-500" },
    { id: "obsidian", name: "Obsidian Black", color: "bg-zinc-900 border border-zinc-700" },
    { id: "alpine", name: "Alpine White", color: "bg-slate-100" },
    { id: "violet", name: "Cosmic Violet", color: "bg-purple-600" },
  ];

  return (
    <div className="w-full flex flex-col gap-6 p-6 rounded-3xl glass-panel text-white border border-slate-800 shadow-2xl">
      {/* SECTION 1: GUIDED FLOW STEPPER */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon name="route" size={20} className="text-indigo-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Interactive Flow Tour</h3>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
            Step Selector
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {steps.map((step) => {
            const isActive = currentFlow === step.id;
            return (
              <button
                key={step.id}
                onClick={() => onNavigate(step.id)}
                className={`p-3 rounded-2xl text-left transition-all duration-200 flex items-start gap-3 border ${
                  isActive
                    ? "bg-indigo-600/30 border-indigo-500 text-white shadow-lg shadow-indigo-500/20 scale-[1.02]"
                    : "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${isActive ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-400"}`}>
                  <Icon name={step.icon} size={18} fill={isActive} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{step.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: HARDWARE CUSTOMIZATION & 3D CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
        {/* Hardware Chassis Finish */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Icon name="palette" size={16} className="text-cyan-400" />
            <span>Chassis Finish</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => onChangeTheme(t.id)}
                className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-2 transition-all ${
                  chassisTheme === t.id
                    ? "bg-slate-800 border-cyan-400 text-white shadow"
                    : "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white"
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${t.color}`} />
                <span className="truncate">{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Perspective Rotation Presets */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Icon name="3d_rotation" size={16} className="text-pink-400" />
            <span>3D Camera Angle</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "front", label: "Front View", icon: "smartphone" },
              { id: "perspective", label: "3/4 Tilt", icon: "crop_rotate" },
              { id: "back", label: "Rear Camera", icon: "center_focus_strong" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => onChangeRotation(p.id as any)}
                className={`p-2 rounded-xl text-xs font-medium border flex flex-col items-center gap-1 text-center transition-all ${
                  rotationPreset === p.id
                    ? "bg-slate-800 border-pink-500 text-white shadow"
                    : "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white"
                }`}
              >
                <Icon name={p.icon} size={18} />
                <span className="text-[11px]">{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: SYSTEM NOTIFICATION TESTER & REALTIME EVENT LOG */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
        {/* Quick Action Triggers */}
        <div className="md:col-span-1 space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Icon name="notifications" size={16} className="text-amber-400" />
            <span>Dynamic Island Alerts</span>
          </label>
          <div className="space-y-1.5">
            <button
              onClick={() => onTriggerNotification("Incoming Call", "Alex Rivera (Atrina Team)", "call")}
              className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium hover:bg-slate-800 text-slate-300 flex items-center justify-between"
            >
              <span>Test Call Alert</span>
              <Icon name="call" size={14} className="text-emerald-400" />
            </button>
            <button
              onClick={() => onTriggerNotification("Low Battery", "15% Remaining - Connect Charger", "battery_alert")}
              className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium hover:bg-slate-800 text-slate-300 flex items-center justify-between"
            >
              <span>Test Battery Alert</span>
              <Icon name="battery_alert" size={14} className="text-amber-400" />
            </button>
          </div>
        </div>

        {/* Real-time Interaction Event Log Console */}
        <div className="md:col-span-2 space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Icon name="terminal" size={16} className="text-emerald-400" />
              <span>Realtime Telemetry & Touch Event Log</span>
            </label>
            <span className="text-[10px] font-mono text-emerald-400 animate-pulse">● LIVE</span>
          </div>

          <div className="h-28 rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-[11px] text-emerald-400 overflow-y-auto space-y-1 no-scrollbar">
            {eventLogs.length === 0 ? (
              <div className="text-slate-600 italic">Waiting for user interactions...</div>
            ) : (
              eventLogs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-slate-600 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                  <span className="text-emerald-300">{log}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlDeck;
