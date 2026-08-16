"use client";

import React from "react";
import PhoneOS from "./PhoneOS";

export const PhoneModel: React.FC = () => {
  return (
    <div className="relative w-full h-[100dvh] sm:h-auto flex items-center justify-center p-0 sm:p-2 select-none">
      {/* Phone Chassis: Frame on desktop (sm:), full-bleed native size on mobile */}
      <div className="relative w-full h-[100dvh] sm:h-[917px] sm:w-[412px] rounded-none sm:rounded-[52px] bg-white sm:bg-slate-900 p-0 sm:p-[8px] border-none sm:border sm:border-slate-200/90 sm:shadow-2xl flex flex-col overflow-hidden">
        {/* Minimal Hardware Buttons (Desktop Only) */}
        <div
          className="hidden sm:block absolute -left-[3px] top-44 w-[3px] h-12 bg-slate-400 rounded-l-sm"
          title="Volume Up"
        />
        <div
          className="hidden sm:block absolute -left-[3px] top-60 w-[3px] h-12 bg-slate-400 rounded-l-sm"
          title="Volume Down"
        />
        <div
          className="hidden sm:block absolute -right-[3px] top-44 w-[3px] h-16 bg-slate-400 rounded-r-sm"
          title="Power Button"
        />

        {/* Inner Phone Display Container */}
        <div className="relative w-full h-full rounded-none sm:rounded-[44px] overflow-hidden bg-white flex flex-col">
          <PhoneOS />
        </div>
      </div>
    </div>
  );
};

export default PhoneModel;

