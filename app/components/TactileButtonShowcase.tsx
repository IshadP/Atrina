"use client";

import React, { useState } from "react";
import TactileButton from "./TactileButton";
import Icon from "./Icon";
import { motion, AnimatePresence } from "framer-motion";

export const TactileButtonShowcase: React.FC = () => {
  const [interactiveDropdownOpen, setInteractiveDropdownOpen] = useState(false);
  const [selectedDropdownOption, setSelectedDropdownOption] = useState("This is going to be abutton");
  const [clickCount, setClickCount] = useState(0);
  const [lastAction, setLastAction] = useState("Ready - click any button below");

  const dropdownOptions = [
    { label: "This is going to be abutton", icon: "touch_app" },
    { label: "Export to PNG / PDF", icon: "file_download" },
    { label: "Share with Team", icon: "share" },
    { label: "Publish Component", icon: "rocket_launch" },
  ];

  const handleButtonClick = (name: string) => {
    setClickCount((c) => c + 1);
    setLastAction(`Clicked: ${name} (Mechanical spring triggered)`);
  };

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
      {/* Header info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Icon name="smart_button" size={20} />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Tactile 3D Button Component
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            5 Distinct States & Variants • Framer Motion Spring Press Physics • Material Symbols
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800">
          <span className="text-slate-400">Total Clicks: <strong className="text-emerald-400">{clickCount}</strong></span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 truncate max-w-[200px]">{lastAction}</span>
        </div>
      </div>

      {/* The 5 States Exact Grid (Recreating mockup faithfully) */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#eaeef4] border-2 border-dashed border-indigo-400/60 relative overflow-hidden">
        <div className="absolute top-2 right-3 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500">
          Mockup 5-State Matrix
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 max-w-2xl mx-auto">
          {/* 1. Default (White Idle) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-mono font-medium text-slate-600">
              1. Default (Idle / Raised)
            </span>
            <TactileButton
              variant="default"
              state="idle"
              onClick={() => handleButtonClick("Default White Button")}
            >
              This is going to be abutton
            </TactileButton>
          </div>

          {/* 4. Active / Pressed (Green Pressed State with shadow ledge exposed) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-mono font-medium text-slate-600">
              4. Pressed (Down-state simulation)
            </span>
            <TactileButton
              variant="success"
              state="pressed"
              onClick={() => handleButtonClick("Green Pressed State")}
            >
              This is going to be abutton
            </TactileButton>
          </div>

          {/* 2. Disabled (White Disabled State) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-mono font-medium text-slate-600">
              2. Disabled (Muted text & border)
            </span>
            <TactileButton
              variant="default"
              disabled
              state="disabled"
              onClick={() => handleButtonClick("Disabled Button")}
            >
              This is going to be abutton
            </TactileButton>
          </div>

          {/* 5. Success (Green Idle / Hoverable) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-mono font-medium text-slate-600">
              5. Success / Active (Green Idle)
            </span>
            <TactileButton
              variant="success"
              state="idle"
              onClick={() => handleButtonClick("Success Green Button")}
            >
              This is going to be abutton
            </TactileButton>
          </div>

          {/* 3. Dropdown (White with arrow_drop_down Material Icon) */}
          <div className="flex flex-col gap-1.5 relative">
            <span className="text-[11px] font-mono font-medium text-slate-600">
              3. Dropdown (With Material Icon)
            </span>
            <TactileButton
              variant="default"
              isDropdown
              isOpen={interactiveDropdownOpen}
              onClick={() => {
                setInteractiveDropdownOpen((prev) => !prev);
                handleButtonClick("Dropdown Button");
              }}
            >
              {selectedDropdownOption}
            </TactileButton>

            {/* Interactive Dropdown Menu Popover */}
            <AnimatePresence>
              {interactiveDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-[102%] z-30 bg-white border-2 border-slate-300 rounded-xl shadow-xl p-1.5 overflow-hidden"
                >
                  {dropdownOptions.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedDropdownOption(opt.label);
                        setInteractiveDropdownOpen(false);
                        handleButtonClick(`Selected: ${opt.label}`);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-800 hover:bg-slate-100 rounded-lg text-left font-medium transition-colors"
                    >
                      <Icon name={opt.icon} size={18} className="text-slate-600" />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Live Interactive Playground with Material Icons */}
      <div className="border-t border-slate-800 pt-5 space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Icon name="tune" size={16} className="text-cyan-400" />
          <span>Interactive Playground with Icons & Variants</span>
        </h3>

        <div className="flex flex-wrap gap-4 items-center">
          {/* Button with left icon */}
          <TactileButton
            variant="default"
            leftIcon="add_shopping_cart"
            onClick={() => handleButtonClick("Add to Cart")}
          >
            Add to Cart
          </TactileButton>

          {/* Green button with check icon */}
          <TactileButton
            variant="success"
            leftIcon="check_circle"
            onClick={() => handleButtonClick("Confirm Order")}
          >
            Confirm Order
          </TactileButton>

          {/* Button with right icon */}
          <TactileButton
            variant="default"
            rightIcon="arrow_forward"
            onClick={() => handleButtonClick("Next Step")}
          >
            Continue Next
          </TactileButton>

          {/* Green dropdown */}
          <TactileButton
            variant="success"
            isDropdown
            onClick={() => handleButtonClick("Green Dropdown")}
          >
            Quick Actions
          </TactileButton>
        </div>
      </div>
    </div>
  );
};

export default TactileButtonShowcase;
