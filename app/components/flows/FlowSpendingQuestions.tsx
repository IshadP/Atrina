"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import TactileButton from "../TactileButton";

interface FlowSpendingQuestionsProps {
  onBack?: () => void;
  onNext?: () => void;
}

interface Question {
  id: string;
  title: string;
  options: Array<{ id: string; label: string }>;
}

export const FlowSpendingQuestions: React.FC<FlowSpendingQuestionsProps> = ({
  onBack,
  onNext,
}) => {
  // Store single selected option for each question (default empty)
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions: Question[] = [
    {
      id: "q1",
      title: "How often do you make unplanned purchases?",
      options: [
        { id: "few_times", label: "Few times a week" },
        { id: "once_week", label: "Once a week" },
        { id: "once_few_weeks", label: "Once a few weeks" },
        { id: "dont_remember", label: "I don’t remember" },
      ],
    },
    {
      id: "q2",
      title: "How do you usually decide how much to save each month?",
      options: [
        { id: "regularly", label: "🎯 I save regularly" },
        { id: "whats_left", label: "💸 I save what's left" },
        { id: "depends_month", label: "🌀 depends on the month" },
        { id: "dont_save", label: "👻 I don’t save at all" },
      ],
    },
    {
      id: "q3",
      title: "How often do you check balance of your account?",
      options: [
        { id: "scared", label: "😰 Only when I'm scared something bounced" },
        { id: "few_times_check", label: "📲 Few times a week, just to check" },
        { id: "once_month_trust", label: "🧘 Once a month, I trust the process" },
        { id: "actively_avoid", label: "🙈 I actively avoid it" },
      ],
    },
  ];

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === 3;
  const progressPercent = allAnswered ? 33.3 : (answeredCount / 3) * 33.3;

  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedAnswers = {
      ...answers,
      [questionId]: optionId,
    };

    setAnswers(updatedAnswers);

    // If all 3 questions are answered, smoothly transition to the next goal screen automatically
    if (Object.keys(updatedAnswers).length === 3) {
      setTimeout(() => {
        onNext?.();
      }, 350); // 350ms gives immediate tactile feedback before smooth transition
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-start items-center bg-white px-4 py-5 select-none overflow-y-auto no-scrollbar">
      {/* 1. Linear Determinate Progress Indicator */}
      <div className="w-full max-w-[380px] pt-1 pb-4 flex flex-col gap-2">
        <div className="w-full h-[6px] bg-[#EAEAEA] rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-[#5CAA46] rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>
      </div>

      {/* 2. Main Content Container */}
      <div className="w-full max-w-[380px] flex flex-col gap-8 pb-8">
        {/* Page Header (Geist, 24px, 24px line height, -2% kerning, weight 600) */}
        <h1
          className="text-black font-semibold text-[24px]"
          style={{
            fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            lineHeight: "24px",
            letterSpacing: "-0.02em",
          }}
        >
          Let’s understand how you spend
        </h1>

        {/* Question Blocks */}
        <div className="flex flex-col gap-8">
          {questions.map((q) => {
            const selectedOptionId = answers[q.id];

            return (
              <div key={q.id} className="flex flex-col gap-3.5">
                {/* Question Title (Geist, 18px, 24px line height, -2% kerning, weight 600) */}
                <h2
                  className="text-black font-semibold text-[18px]"
                  style={{
                    fontFamily: "var(--font-geist-sans), Geist, sans-serif",
                    lineHeight: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {q.title}
                </h2>

                {/* Group of 4 Options */}
                <div className="flex flex-wrap gap-2.5 items-center">
                  {q.options.map((opt) => {
                    const isSelected = selectedOptionId === opt.id;

                    return (
                      <TactileButton
                        key={opt.id}
                        variant={isSelected ? "success" : "default"}
                        isSelected={isSelected} // Triggers hunker-down state with equal all-around border
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className="transition-all"
                      >
                        {opt.label}
                      </TactileButton>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FlowSpendingQuestions;
