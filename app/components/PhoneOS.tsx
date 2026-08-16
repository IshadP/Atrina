"use client";

import React, { useState, useEffect } from "react";
import Icon from "./Icon";
import FlowSpendingPlan from "./flows/FlowSpendingPlan";
import FlowSpendingQuestions from "./flows/FlowSpendingQuestions";
import FlowSetGoal from "./flows/FlowSetGoal";
import FlowSavingBreakdown from "./flows/FlowSavingBreakdown";

export type FlowId =
  | "intro"
  | "questions"
  | "goal"
  | "breakdown"
  | "spending_plan"
  | "home"
  | "payment"
  | "ai"
  | "music"
  | "camera"
  | "tracking";

export const PhoneOS: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<FlowId>("intro");
  const [currentTime, setCurrentTime] = useState<string>("09:41");
  const [batteryLevel] = useState<number>(88);

  // Dynamic user data state
  const [spendingAnswers, setSpendingAnswers] = useState<Record<string, string>>({
    q1: "few_times",
    q2: "regularly",
    q3: "few_times_check",
  });
  const [monthlyIncome, setMonthlyIncome] = useState<number>(25000);
  const [monthlySavingsTarget, setMonthlySavingsTarget] = useState<number>(2500);
  const [durationValue, setDurationValue] = useState<number>(10);
  const [durationUnit, setDurationUnit] = useState<"Months" | "Years" | "Weeks">("Months");
  const [currency, setCurrency] = useState<"₹" | "$" | "€" | "£">("₹");
  const [selectedGoal, setSelectedGoal] = useState<string | null>("trip");

  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      const hours = d.getHours().toString().padStart(2, "0");
      const mins = d.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${mins}`);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full bg-white text-slate-900 flex flex-col justify-between overflow-hidden select-none">
      {/* TOP STATUS BAR (Visible only on Desktop mock frame, Hidden on real Mobile viewports) */}
      <div className="hidden sm:flex relative z-40 px-6 pt-3 pb-1 items-center justify-between text-xs font-semibold text-slate-800 shrink-0">
        {/* Clock */}
        <span className="font-semibold tracking-tight text-[13px] text-slate-900">9:30</span>

        {/* Center Camera Punch Hole */}
        <div className="w-4 h-4 rounded-full bg-slate-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-950/80 border border-slate-700" />
        </div>

        {/* System Indicators (WiFi & Battery) */}
        <div className="flex items-center gap-1.5 text-slate-900">
          <Icon name="wifi" size={15} color="#0f172a" />
          <Icon name="signal_cellular_alt" size={15} color="#0f172a" />
          <Icon name="battery_full" size={15} fill color="#0f172a" />
        </div>
      </div>

      {/* DEDICATED SCREEN CONTENT */}
      <div className="flex-1 overflow-hidden bg-white">
        {currentStep === "intro" && (
          <FlowSpendingPlan
            onBack={() => {
              console.log("Go Back clicked");
            }}
            onProceed={() => {
              setCurrentStep("questions");
            }}
          />
        )}
        {currentStep === "questions" && (
          <FlowSpendingQuestions
            onBack={() => {
              setCurrentStep("intro");
            }}
            onNext={() => {
              setCurrentStep("goal");
            }}
          />
        )}
        {currentStep === "goal" && (
          <FlowSetGoal
            onBack={() => {
              setCurrentStep("questions");
            }}
            onNext={() => {
              setCurrentStep("breakdown");
            }}
          />
        )}
        {currentStep === "breakdown" && (
          <FlowSavingBreakdown
            currency={currency}
            monthlyIncome={monthlyIncome}
            monthlySavingsTarget={monthlySavingsTarget}
            durationValue={durationValue}
            durationUnit={durationUnit}
            selectedGoalId={selectedGoal}
            answers={spendingAnswers}
            onBack={() => {
              setCurrentStep("goal");
            }}
            onModify={() => {
              setCurrentStep("goal");
            }}
            onStart={() => {
              // Reset to start of flow
              setCurrentStep("intro");
            }}
          />
        )}
      </div>
    </div>
  );
};

export default PhoneOS;
