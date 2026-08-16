"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TactileButton from "../TactileButton";
import Icon from "../Icon";
import TactileBottomSheet, { BottomSheetOption } from "../TactileBottomSheet";
import {
  calculateSavingsBreakdown,
  FIGMA_TOKENS,
  Frequency,
  CurrencySymbol,
  TimeUnit,
  SpendingAnswers,
} from "../../data";

interface FlowSavingBreakdownProps {
  onBack?: () => void;
  onModify?: () => void;
  onStart?: () => void;
  currency?: CurrencySymbol;
  monthlyIncome?: number;
  monthlySavingsTarget?: number;
  durationValue?: number;
  durationUnit?: TimeUnit;
  selectedGoalId?: string | null;
  answers?: SpendingAnswers;
}

const FREQUENCY_OPTIONS: BottomSheetOption[] = [
  {
    id: "Weekly",
    label: "Weekly",
    sublabel: "Save ₹2,500 every 7 days",
    icon: "calendar_view_week",
  },
  {
    id: "Monthly",
    label: "Monthly",
    sublabel: "Save ₹10,000 every month",
    icon: "calendar_month",
  },
  {
    id: "Daily",
    label: "Daily",
    sublabel: "Save ₹350 every day",
    icon: "today",
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  if (endAngle - startAngle >= 359.99) endAngle = startAngle + 359.9;
  const s = polarToCartesian(cx, cy, r, startAngle);
  const e = polarToCartesian(cx, cy, r, endAngle);
  const large = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

interface DonutArcProps {
  cx: number;
  cy: number;
  r: number;
  strokeWidth: number;
  color: string;
  startAngle: number;
  endAngle: number;
  animDelay: number;
}

const DonutArc: React.FC<DonutArcProps> = ({
  cx,
  cy,
  r,
  strokeWidth,
  color,
  startAngle,
  endAngle,
  animDelay,
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const t = setTimeout(() => {
      const t0 = performance.now();
      const dur = 750;
      const tick = (now: number) => {
        const elapsed = Math.min(now - t0, dur);
        const ease = 1 - Math.pow(1 - elapsed / dur, 3);
        setProgress(ease);
        if (elapsed < dur) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, animDelay);
    return () => clearTimeout(t);
  }, [animDelay, startAngle, endAngle]);

  const currentEnd = startAngle + (endAngle - startAngle) * progress;
  if (Math.abs(currentEnd - startAngle) < 0.2) return null;

  return (
    <path
      d={describeArc(cx, cy, r, startAngle, currentEnd)}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="butt"
    />
  );
};

export const FlowSavingBreakdown: React.FC<FlowSavingBreakdownProps> = ({
  onBack,
  onModify,
  onStart,
  currency = "₹",
  monthlyIncome = 25000,
  monthlySavingsTarget = 10000,
  durationValue = 10,
  durationUnit = "Months",
  selectedGoalId = "trip",
  answers = {},
}) => {
  const [frequency, setFrequency] = useState<Frequency>("Weekly");
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [chartKey, setChartKey] = useState(0);

  // Centralized calculations driven by data.ts
  const data = calculateSavingsBreakdown({
    currency,
    monthlyIncome,
    monthlySavingsTarget,
    durationValue,
    durationUnit,
    selectedGoalId,
    frequency,
    answers,
  });

  const R = (data.donutSize - data.strokeWidth) / 2;
  const CX = data.donutSize / 2;
  const CY = data.donutSize / 2;

  const handleFreqSelect = (fId: string) => {
    setFrequency(fId as Frequency);
    setChartKey((k) => k + 1);
  };

  return (
    <div
      className="relative w-full h-full flex flex-col bg-white text-slate-900 overflow-hidden select-none"
      style={{ fontFamily: "var(--font-geist-sans), Geist, sans-serif" }}
    >
      {/* ── SCROLLABLE MAIN CONTENT AREA ── */}
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-4 pb-4">
        {/* Frame 36: Top Header Area */}
        <div
          className="w-full pt-6 pb-4 px-4 flex flex-col justify-center items-start gap-4"
          style={{ borderBottom: `1px solid ${FIGMA_TOKENS.borderLight}` }}
        >
          <div className="w-full flex flex-col gap-2">
            <div
              className="text-[24px] font-semibold leading-[32px]"
              style={{ color: FIGMA_TOKENS.textMuted }}
            >
              In {data.headlineMonths} Months, You Will Save
            </div>

            <div
              className="text-[24px] font-semibold leading-[32px]"
              style={{ color: FIGMA_TOKENS.greenPrimary }}
            >
              {data.formattedTargetSaved},
            </div>

            <div
              className="text-[24px] font-semibold leading-[32px]"
              style={{ color: FIGMA_TOKENS.textMuted }}
            >
              if you save
            </div>

            {/* Pill & Button Row */}
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              {/* Green Amount Badge */}
              <div
                className="h-[44px] p-[2px] rounded-[12px] flex items-center"
                style={{ background: FIGMA_TOKENS.badgeGreenBg }}
              >
                <div
                  className="px-3 py-2 rounded-[10px] flex items-center justify-center gap-1"
                  style={{ background: FIGMA_TOKENS.badgeGreenInner }}
                >
                  <span
                    className="text-[20px] font-semibold leading-[20px] tracking-[0.2px]"
                    style={{ color: FIGMA_TOKENS.greenPrimary }}
                  >
                    {data.formattedPeriodicSavings}
                  </span>
                </div>
              </div>

              {/* Weekly Tactile Dropdown Button */}
              <TactileButton
                variant="default"
                isDropdown
                isOpen={isBottomSheetOpen}
                onClick={() => setIsBottomSheetOpen(true)}
              >
                <span
                  className="text-[14px] font-medium leading-[20px] tracking-[0.14px]"
                  style={{ color: FIGMA_TOKENS.btnText }}
                >
                  {data.frequency}
                </span>
              </TactileButton>
            </div>

            <div
              className="text-[24px] font-semibold leading-[32px] pt-1"
              style={{ color: FIGMA_TOKENS.textMuted }}
            >
              starting this week.
            </div>
          </div>
        </div>

        {/* Frame 40: Breakdown Section */}
        <div className="w-full px-4 flex flex-col justify-center items-center gap-4">
          {/* Frame 45: Title Row */}
          <div className="w-full flex items-center gap-2">
            <span
              className="text-[20px] font-semibold leading-[32px]"
              style={{ color: FIGMA_TOKENS.textMuted }}
            >
              Here is your new
            </span>

            <TactileButton
              variant="default"
              isDropdown
              isOpen={isBottomSheetOpen}
              onClick={() => setIsBottomSheetOpen(true)}
              className="scale-95 origin-left"
            >
              <span
                className="text-[14px] font-medium leading-[20px] tracking-[0.14px]"
                style={{ color: FIGMA_TOKENS.btnText }}
              >
                {data.frequency}
              </span>
            </TactileButton>

            <span
              className="text-[20px] font-semibold leading-[32px]"
              style={{ color: FIGMA_TOKENS.textMuted }}
            >
              breakdown
            </span>
          </div>

          {/* Container with SVG Donut Chart & Floating Callouts */}
          <div
            key={chartKey}
            className="w-full relative flex flex-col justify-start items-center my-1"
            style={{ minHeight: "220px" }}
          >
            {/* SVG Donut Chart (192 x 192) */}
            <div className="relative flex items-center justify-center" style={{ width: data.donutSize, height: data.donutSize }}>
              <svg width={data.donutSize} height={data.donutSize} style={{ overflow: "visible" }}>
                {/* Base background track */}
                <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F1F3F5" strokeWidth={data.strokeWidth} />

                {/* Animated Arcs calculated by data.ts */}
                {data.arcs.map((arc, i) => (
                  <DonutArc
                    key={`${chartKey}-${arc.name}`}
                    cx={CX}
                    cy={CY}
                    r={R}
                    strokeWidth={data.strokeWidth}
                    color={arc.color}
                    startAngle={arc.startAngle}
                    endAngle={arc.endAngle}
                    animDelay={i * 120}
                  />
                ))}
              </svg>

              {/* Center Text (Total & Period Total) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span
                  className="text-[10px] font-bold uppercase tracking-[1px] leading-[15px]"
                  style={{ color: FIGMA_TOKENS.centerLabelMuted }}
                >
                  TOTAL
                </span>
                <span
                  className="text-[12px] font-bold leading-[16px]"
                  style={{ color: FIGMA_TOKENS.legendText }}
                >
                  {data.formattedPeriodicTotalBudget}
                </span>
              </div>
            </div>

            {/* Floating Badges calculated by data.ts */}
            {data.arcs.map((arc, i) => (
              <motion.div
                key={arc.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.1, type: "spring", stiffness: 400, damping: 22 }}
                className="absolute px-2 py-1 rounded-[6px] flex flex-col items-center justify-center shadow-xs"
                style={{
                  ...arc.badgePosition,
                  background: arc.badgeBg,
                }}
              >
                <span
                  className="text-[12px] font-bold leading-[16px]"
                  style={{ color: arc.badgeTextColor }}
                >
                  {arc.formattedValue}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Minimal Legend Row */}
          <div className="w-full flex items-center justify-between px-2 pt-1">
            {data.legend.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ background: item.color }}
                />
                <span
                  className="text-[14px] font-medium leading-[20px]"
                  style={{ color: FIGMA_TOKENS.legendText }}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          {/* Frame 52: View detailed breakdown pill */}
          <div className="flex justify-center pt-1">
            <TactileButton
              variant="default"
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="scale-95"
            >
              <div className="flex items-center gap-1.5 px-2 py-0.5">
                <Icon
                  name={showBreakdown ? "keyboard_arrow_up" : "keyboard_arrow_down"}
                  size={18}
                  color={FIGMA_TOKENS.breakdownBtnText}
                />
                <span
                  className="text-[14px] font-medium leading-[20px]"
                  style={{ color: FIGMA_TOKENS.breakdownBtnText }}
                >
                  View detailed breakdown
                </span>
              </div>
            </TactileButton>
          </div>

          {/* Collapsible Detailed Breakdown Panel */}
          <AnimatePresence>
            {showBreakdown && (
              <motion.div
                initial={{ height: 0, opacity: 0, scale: 0.98 }}
                animate={{ height: "auto", opacity: 1, scale: 1 }}
                exit={{ height: 0, opacity: 0, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className="w-full overflow-hidden rounded-[14px] bg-[#F8FAFC] border border-[#D3D3D3] p-3 flex flex-col gap-2.5 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
              >
                {/* Categorized Rows */}
                <div className="flex flex-col gap-2">
                  {data.arcs.map((item, index) => {
                    const isSavings = item.name === "Savings";

                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.2 }}
                        className={`p-2.5 rounded-[10px] border flex flex-col gap-2 transition-all ${
                          isSavings
                            ? "bg-[#F0FDF4] border-[#D7EDD1] shadow-[0_1px_3px_rgba(43,100,10,0.06)]"
                            : "bg-white border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                        }`}
                      >
                        {/* Top Label & Amount Line */}
                        <div className="flex items-center justify-between">
                          {/* Left: Indicator Dot & Name */}
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3 h-3 rounded-full shrink-0 shadow-xs"
                              style={{ background: item.color }}
                            />
                            <span
                              className={`text-[13px] font-semibold ${
                                isSavings ? "text-[#2B640A]" : "text-slate-800"
                              }`}
                            >
                              {item.name}
                            </span>
                          </div>

                          {/* Right: Percentage Badge & Amount */}
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                isSavings
                                  ? "bg-[#D7EDD1] text-[#2B640A]"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {item.percentage}%
                            </span>
                            <span
                              className={`text-[14px] font-bold ${
                                isSavings ? "text-[#2B640A]" : "text-slate-900"
                              }`}
                            >
                              {item.formattedValue}
                            </span>
                          </div>
                        </div>

                        {/* Bottom: Proportional Visual Meter Bar */}
                        <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percentage}%` }}
                            transition={{
                              delay: 0.15 + index * 0.08,
                              type: "spring",
                              stiffness: 300,
                              damping: 24,
                            }}
                            className="h-full rounded-full"
                            style={{ background: item.color }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Total Period Summary Footer */}
                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between px-1 text-[12px] font-semibold text-slate-600">
                  <span>Total {data.frequency} Allocation</span>
                  <span className="font-bold text-slate-900 text-[13px]">
                    {data.formattedPeriodicTotalBudget} (100%)
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Frame 34 / Frame 46: Tip Box */}
          <div className="w-full flex items-center justify-center">
            <div
              className="w-full p-2.5 rounded-[13px] flex items-center gap-3"
              style={{ background: FIGMA_TOKENS.tipBg }}
            >
              <div
                className="shrink-0 flex items-center justify-center text-[18px]"
                style={{ color: FIGMA_TOKENS.tipText }}
              >
                🔥
              </div>
              <div
                className="flex-1 text-[14px] font-semibold leading-snug"
                style={{ color: FIGMA_TOKENS.tipText }}
              >
                {data.tipText}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── STICKY BOTTOM ACTION FOOTER (Z-INDEX 40) ── */}
      <div className="sticky bottom-0 z-40 shrink-0 w-full px-4 pt-2.5 pb-2 flex flex-col gap-2.5 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <TactileButton
          variant="default"
          className="w-full"
          onClick={onModify}
        >
          <span className="w-full text-center font-bold text-[14px] text-slate-800">
            Modify Plan
          </span>
        </TactileButton>

        <TactileButton
          variant="success"
          className="w-full"
          onClick={onStart}
        >
          <span className="w-full text-center font-bold text-[14px] text-[#1E4D17]">
            Start Saving Today
          </span>
        </TactileButton>

        {/* Home Indicator Bar (Desktop frame only) */}
        <div className="hidden sm:block w-28 h-1 bg-black rounded-full mx-auto mt-0.5 shrink-0" />
      </div>

      {/* ── TACTILE BOTTOM SHEET (Z-INDEX 50) ── */}
      <TactileBottomSheet
        isOpen={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        title="Select Saving Frequency"
        subtitle="Choose how often you want to set aside money"
        options={FREQUENCY_OPTIONS}
        selectedId={frequency}
        onSelect={handleFreqSelect}
      />
    </div>
  );
};

export default FlowSavingBreakdown;



