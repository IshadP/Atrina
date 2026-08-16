"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";
import TactileButton from "./TactileButton";

export interface BottomSheetOption {
  id: string;
  label: string;
  sublabel?: string;
  icon?: string;
}

export interface TactileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  options: BottomSheetOption[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export const TactileBottomSheet: React.FC<TactileBottomSheetProps> = ({
  isOpen,
  onClose,
  title = "Select Option",
  subtitle,
  options,
  selectedId,
  onSelect,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end pointer-events-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs cursor-pointer"
          />

          {/* Sheet Modal */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              damping: 28,
              stiffness: 350,
            }}
            className="relative z-10 w-full bg-white rounded-t-[28px] border-t border-slate-200 shadow-2xl px-5 pt-3 pb-7 flex flex-col gap-4 max-h-[80%] overflow-y-auto no-scrollbar"
            style={{
              fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            }}
          >
            {/* Grab Handle */}
            <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-1 shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-bold text-[17px] text-slate-900 tracking-tight">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            {/* Options List with Tactile styling */}
            <div className="flex flex-col gap-2.5 py-1">
              {options.map((opt) => {
                const isSelected = selectedId === opt.id;
                return (
                  <TactileButton
                    key={opt.id}
                    variant={isSelected ? "success" : "default"}
                    isSelected={isSelected}
                    align="left"
                    onClick={() => {
                      onSelect(opt.id);
                      onClose();
                    }}
                    className="w-full"
                  >
                    <div className="w-full flex items-center justify-between py-0.5">
                      <div className="flex items-center gap-2.5">
                        {opt.icon && (
                          <Icon
                            name={opt.icon}
                            size={18}
                            className={isSelected ? "text-[#1E4D17]" : "text-slate-600"}
                          />
                        )}
                        <div className="flex flex-col text-left">
                          <span className="font-semibold text-[14px]">
                            {opt.label}
                          </span>
                          {opt.sublabel && (
                            <span className="text-[11px] text-slate-500">
                              {opt.sublabel}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-[#5CAA46] text-white flex items-center justify-center shrink-0">
                          <Icon name="check" size={14} />
                        </span>
                      )}
                    </div>
                  </TactileButton>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TactileBottomSheet;
