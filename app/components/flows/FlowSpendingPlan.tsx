"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import TactileButton from "../TactileButton";
import Icon from "../Icon";

interface FlowSpendingPlanProps {
  onBack?: () => void;
  onProceed?: () => void;
}

export const FlowSpendingPlan: React.FC<FlowSpendingPlanProps> = ({
  onBack,
  onProceed,
}) => {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center bg-white px-4 py-4 select-none">
      {/* Top Main Visual Card with Blue Gradient & Coin Sunburst */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="w-full max-w-[380px] h-[640px] relative overflow-hidden rounded-[52px] border border-[#CEDFFF]/60 flex flex-col items-center justify-end p-6 text-center shadow-[0_20px_50px_-10px_rgba(21,87,209,0.35)]"
        style={{
          background: "linear-gradient(206deg, #A5C1F7 0%, #1557D1 75%, #023262 100%)",
        }}
      >
        {/* Subtle Frosted Inner Ambient Overlay */}
        <div className="absolute inset-0 bg-white/[0.03] pointer-events-none rounded-[52px]" />

        {/* Dynamic Light Background Ambient Ray / Glow */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-yellow-300/25 rounded-full blur-[90px] pointer-events-none" />

        {/* Center SVG Coin with Projected Rays (Positioned behind text at bottom: 0) */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.1,
          }}
          className="absolute bottom-0 inset-x-0 h-[520px] pointer-events-none z-0 flex items-end justify-center"
        >
          <div className="relative w-[320px] h-full">
            <Image
              src="/coin.svg"
              alt="Coin and light rays"
              fill
              priority
              className="object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)]"
            />
          </div>
        </motion.div>

        {/* Heading Typography positioned in front of SVG */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative z-10 text-white font-semibold text-[24px] max-w-[298px] mx-auto pb-6"
          style={{
            fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            lineHeight: "32px",
            letterSpacing: "-0.02em", // -2% leading/letter-spacing
          }}
        >
          We will help you build a plan based on your spending habits!
        </motion.h2>
      </motion.div>

      {/* Action Buttons Section on White Background */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="w-full max-w-[380px] flex flex-col items-center gap-3 pt-4 pb-3"
      >
        {/* Tactile 3D Green Action Button */}
        <TactileButton
          variant="success"
          className="w-full"
          onClick={onProceed}
        >
          <div className="w-full flex items-center justify-center gap-1.5 font-medium text-[14px]">
            <span>Start Creating a Plan</span>
            <Icon name="keyboard_double_arrow_right" size={18} className="shrink-0" />
          </div>
        </TactileButton>

        {/* Tactile White "Go Back" Button with Spring Click Feel */}
        <TactileButton
          variant="default"
          className="w-full"
          onClick={onBack}
        >
          <span className="w-full text-center font-medium text-[14px]">
            Go Back
          </span>
        </TactileButton>
      </motion.div>
    </div>
  );
};

export default FlowSpendingPlan;
