"use client";

import React, { useState } from "react";
import Icon from "../Icon";

interface FlowCameraProps {
  onTriggerNotification?: (title: string, message: string, icon: string) => void;
  onLogEvent?: (event: string) => void;
}

export const FlowCamera: React.FC<FlowCameraProps> = ({ onTriggerNotification, onLogEvent }) => {
  const [mode, setMode] = useState<"photo" | "ai_scan" | "video">("ai_scan");
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [scannedObjects, setScannedObjects] = useState<Array<{ name: string; confidence: string; x: number; y: number }>>([
    { name: "Atrina Smart Device", confidence: "99.8%", x: 45, y: 38 },
    { name: "High-Res Display", confidence: "97.4%", x: 22, y: 65 },
  ]);

  const handleShutter = () => {
    setFlashActive(true);
    onLogEvent?.(`Camera Capture Triggered [Mode: ${mode.toUpperCase()}]`);
    setTimeout(() => {
      setFlashActive(false);
      if (mode === "ai_scan") {
        setScannedObjects((prev) => [
          ...prev,
          { name: "Neural Chipset", confidence: "99.1%", x: 68, y: 25 },
        ]);
        onTriggerNotification?.("AI Vision Scan", "Identified 3 object targets", "center_focus_strong");
      } else {
        onTriggerNotification?.("Photo Captured", "Saved to Atrina Cloud Photos", "photo_camera");
      }
    }, 300);
  };

  return (
    <div className="relative flex flex-col h-full bg-black text-white p-3 justify-between select-none overflow-hidden">
      {/* Flash effect overlay */}
      {flashActive && <div className="absolute inset-0 bg-white z-50 animate-ping opacity-90 pointer-events-none" />}

      {/* Top Camera Toolbar */}
      <div className="relative z-10 flex items-center justify-between px-1 py-1">
        <button
          onClick={() => {
            onLogEvent?.("Flash Toggled");
          }}
          className="p-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white"
        >
          <Icon name="flash_on" size={18} />
        </button>
        <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>4K 60FPS • AR Lens</span>
        </div>
        <button
          onClick={() => {
            onLogEvent?.("Camera Lens Switched");
          }}
          className="p-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white"
        >
          <Icon name="flip_camera_ios" size={18} />
        </button>
      </div>

      {/* Camera Viewfinder Viewport with Bounding Box overlays */}
      <div className="relative flex-1 my-2 rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-slate-900 via-slate-950 to-zinc-900 flex items-center justify-center">
        {/* Simulated Camera Feed Backdrop */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Viewfinder Corner Guides */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-cyan-400/80 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cyan-400/80 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-cyan-400/80 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-cyan-400/80 rounded-br-lg" />

        {/* Center Target Reticle */}
        <div className="w-16 h-16 rounded-full border border-cyan-400/40 flex items-center justify-center animate-pulse">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
        </div>

        {/* AI Object Scan Bounding Boxes */}
        {mode === "ai_scan" &&
          scannedObjects.map((obj, idx) => (
            <div
              key={idx}
              className="absolute p-2 rounded-lg bg-cyan-950/80 border border-cyan-400/80 text-[10px] text-cyan-200 backdrop-blur-sm shadow-lg animate-fade-in"
              style={{ top: `${obj.y}%`, left: `${obj.x}%` }}
            >
              <div className="flex items-center gap-1 font-semibold">
                <Icon name="center_focus_strong" size={12} className="text-cyan-400" />
                <span>{obj.name}</span>
              </div>
              <p className="text-[9px] text-cyan-400 font-mono mt-0.5">{obj.confidence}</p>
            </div>
          ))}
      </div>

      {/* Mode Selector */}
      <div className="relative z-10 flex justify-center gap-4 py-1 text-xs font-semibold uppercase tracking-wider">
        {(["photo", "ai_scan", "video"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              onLogEvent?.(`Camera Mode Changed: ${m.toUpperCase()}`);
            }}
            className={`transition-colors ${
              mode === m ? "text-cyan-400 border-b-2 border-cyan-400 pb-0.5" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {m.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Shutter Dock */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-1">
        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-white/20 overflow-hidden flex items-center justify-center">
          <Icon name="photo_library" size={18} className="text-slate-400" />
        </div>

        {/* Big Shutter Button */}
        <button
          onClick={handleShutter}
          className="w-14 h-14 rounded-full border-4 border-white p-1 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <div className={`w-full h-full rounded-full ${mode === "ai_scan" ? "bg-cyan-400" : mode === "video" ? "bg-red-500" : "bg-white"}`} />
        </button>

        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-white/20 flex items-center justify-center">
          <Icon name="tune" size={18} className="text-slate-400" />
        </div>
      </div>
    </div>
  );
};

export default FlowCamera;
