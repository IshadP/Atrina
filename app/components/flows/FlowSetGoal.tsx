"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Icon from "../Icon";
import TactileButton from "../TactileButton";
import TactileInput from "../TactileInput";
import TactileBottomSheet, { BottomSheetOption } from "../TactileBottomSheet";

interface FlowSetGoalProps {
  onBack?: () => void;
  onNext?: () => void;
}

const UNIT_OPTIONS: BottomSheetOption[] = [
  { id: "Months", label: "Months", sublabel: "Calculate in monthly milestones", icon: "calendar_month" },
  { id: "Years", label: "Years", sublabel: "Calculate in yearly targets", icon: "event" },
  { id: "Weeks", label: "Weeks", sublabel: "Calculate in weekly increments", icon: "date_range" },
];

const CURRENCY_OPTIONS: BottomSheetOption[] = [
  { id: "₹", label: "₹ (INR)", sublabel: "Indian Rupee", icon: "currency_rupee" },
  { id: "$", label: "$ (USD)", sublabel: "US Dollar", icon: "attach_money" },
  { id: "€", label: "€ (EUR)", sublabel: "Euro", icon: "euro" },
  { id: "£", label: "£ (GBP)", sublabel: "British Pound", icon: "currency_pound" },
];

export const FlowSetGoal: React.FC<FlowSetGoalProps> = ({
  onBack,
  onNext,
}) => {
  const [currency, setCurrency] = useState("₹");
  const [monthlyEarn, setMonthlyEarn] = useState("");
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [monthlySave, setMonthlySave] = useState("");
  const [saveDuration, setSaveDuration] = useState("");
  const [timeUnit, setTimeUnit] = useState("Months");

  const [isUnitSheetOpen, setIsUnitSheetOpen] = useState(false);
  const [isCurrencySheetOpen, setIsCurrencySheetOpen] = useState(false);

  const goals = [
    { id: "trip", label: "A Trip" },
    { id: "car", label: "Buying a car" },
    { id: "emergency", label: "Emergency Funds" },
    { id: "house", label: "Planning for a House" },
    { id: "other", label: "Something else" },
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between items-center bg-white px-4 py-4 select-none overflow-y-auto overflow-x-hidden no-scrollbar"
      style={{ fontFamily: "var(--font-geist-sans), Geist, sans-serif" }}
    >
      {/* Top Header & Progress */}
      <div className="w-full flex flex-col gap-5">
        {/* Progress Bar (at ~66% step) */}
        <div className="w-full h-[6px] bg-[#EAEAEA] rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-[#5CAA46] rounded-full"
            initial={{ width: "33.3%" }}
            animate={{ width: "66.6%" }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>

        {/* Back Arrow & Page Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-1 rounded-lg text-black hover:bg-slate-100 transition-colors cursor-pointer"
            title="Go Back"
          >
            <Icon name="arrow_back" size={24} />
          </button>
          <h1
            className="text-black font-semibold text-[24px]"
            style={{
              lineHeight: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            Now, Let’s set your goal
          </h1>
        </div>

        {/* Form Question 1: Monthly Earning */}
        <div className="flex flex-col gap-2.5 w-full">
          <label
            className="text-black font-semibold text-[18px]"
            style={{
              lineHeight: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            How much do earn monthly?
          </label>
          <TactileInput
            className="w-full"
            value={monthlyEarn}
            onChange={(e) => setMonthlyEarn(e.target.value)}
            placeholder="25,000"
            currencySymbol={currency}
            hasCurrencyDropdown
            onDropdownClick={() => setIsCurrencySheetOpen(true)}
            onClear={() => setMonthlyEarn("")}
          />
        </div>

        {/* Form Question 2: Saving Goal Chips */}
        <div className="flex flex-col gap-2.5 w-full">
          <label
            className="text-black font-semibold text-[18px]"
            style={{
              lineHeight: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            What goal are you saving towards?
          </label>
          <div className="flex flex-wrap gap-2.5 items-center">
            {goals.map((g) => {
              const isSelected = selectedGoal === g.id;
              return (
                <TactileButton
                  key={g.id}
                  variant={isSelected ? "success" : "default"}
                  isSelected={isSelected}
                  onClick={() => setSelectedGoal(isSelected ? null : g.id)}
                >
                  {g.label}
                </TactileButton>
              );
            })}
          </div>
        </div>

        {/* Form Question 3: How much can you save monthly */}
        <div className="flex flex-col gap-2.5 w-full">
          <label
            className="text-black font-semibold text-[18px]"
            style={{
              lineHeight: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            How much can you save monthly
          </label>
          <TactileInput
            className="w-full"
            value={monthlySave}
            onChange={(e) => setMonthlySave(e.target.value)}
            placeholder="25,000"
            currencySymbol={currency}
            hasCurrencyDropdown
            onDropdownClick={() => setIsCurrencySheetOpen(true)}
            onClear={() => setMonthlySave("")}
          />
        </div>

        {/* Form Question 4: You want to save for */}
        <div className="flex flex-col gap-2.5 w-full">
          <label
            className="text-black font-semibold text-[18px]"
            style={{
              lineHeight: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            You want to save for
          </label>
          <div className="flex items-center gap-2.5 w-full">
            <div className="flex-1 min-w-0">
              <TactileInput
                className="w-full"
                value={saveDuration}
                onChange={(e) => setSaveDuration(e.target.value)}
                placeholder="4"
                onClear={() => setSaveDuration("")}
              />
            </div>
            <div className="w-[115px] shrink-0">
              <TactileButton
                variant="default"
                isDropdown
                isOpen={isUnitSheetOpen}
                className="w-full"
                onClick={() => setIsUnitSheetOpen(true)}
              >
                {timeUnit}
              </TactileButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Footer */}
      <div className="w-full border-t border-slate-200 pt-4 pb-2 mt-6 flex flex-col gap-3">
        {/* Total Summary Row */}
        <div className="flex items-center justify-between text-black font-semibold text-[18px]">
          <span>You will save:</span>
          <span className="text-[#2B640A] font-bold text-[20px]">₹ 1 Lakh</span>
        </div>

        {/* Next Button */}
        <TactileButton
          variant="success"
          className="w-full"
          onClick={onNext}
        >
          <div className="w-full text-center font-semibold text-[16px]">
            Next
          </div>
        </TactileButton>
      </div>

      {/* ── UNIT BOTTOM SHEET ── */}
      <TactileBottomSheet
        isOpen={isUnitSheetOpen}
        onClose={() => setIsUnitSheetOpen(false)}
        title="Select Time Unit"
        subtitle="Choose the duration milestone for your goal"
        options={UNIT_OPTIONS}
        selectedId={timeUnit}
        onSelect={(id) => setTimeUnit(id)}
      />

      {/* ── CURRENCY BOTTOM SHEET ── */}
      <TactileBottomSheet
        isOpen={isCurrencySheetOpen}
        onClose={() => setIsCurrencySheetOpen(false)}
        title="Select Currency"
        subtitle="Choose your preferred currency unit"
        options={CURRENCY_OPTIONS}
        selectedId={currency}
        onSelect={(id) => setCurrency(id)}
      />
    </div>
  );
};

export default FlowSetGoal;

