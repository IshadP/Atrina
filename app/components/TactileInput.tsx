"use client";

import React, { useState } from "react";
import Icon from "./Icon";

export interface TactileInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Currency symbol or prefix icon on the left (e.g. "₹", "$") */
  currencySymbol?: string;
  /** Whether to show a dropdown arrow on the currency/prefix pill */
  hasCurrencyDropdown?: boolean;
  /** Clearable button action (shown when there is value) */
  onClear?: () => void;
  /** Right dropdown selector for unit like "Months", "Years" */
  dropdownSuffix?: string;
  onDropdownClick?: () => void;
  className?: string;
}

/**
 * Tactile Input Component with 3D inset/bevel styling matching the Figma design:
 * - Rounded 3D capsule frame
 * - Currency prefix tag with optional dropdown selector (e.g. `▾ ₹`)
 * - Clear (x) button
 * - Geist typography with crisp borders
 */
export const TactileInput: React.FC<TactileInputProps> = ({
  value,
  onChange,
  placeholder = "25,000",
  currencySymbol,
  hasCurrencyDropdown = false,
  onClear,
  dropdownSuffix,
  onDropdownClick,
  className = "",
  disabled = false,
  ...restProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = value !== undefined && value !== "" && value !== null;

  return (
    <div className={`relative inline-flex items-center w-full ${className}`}>
      {/* Input container frame */}
      <div
        className={`w-full flex items-center bg-white rounded-[13px] border-2 transition-all duration-150 overflow-hidden ${
          isFocused
            ? "border-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
            : "border-[#d0d5dc] shadow-[0_2px_4px_rgba(0,0,0,0.04)]"
        }`}
        style={{
          boxShadow: isFocused
            ? "inset 0 1px 2px rgba(0, 0, 0, 0.06), 0 3px 8px -2px rgba(0,0,0,0.1)"
            : "inset 0 1px 1px rgba(0, 0, 0, 0.04)",
        }}
      >
        {/* Left Currency / Selector Pill */}
        {currencySymbol && (
          <button
            type="button"
            disabled={!hasCurrencyDropdown}
            onClick={hasCurrencyDropdown ? onDropdownClick : undefined}
            className={`flex items-center gap-1.5 px-3 py-2 border-r border-[#e2e8f0] bg-slate-50/70 select-none ${
              hasCurrencyDropdown ? "cursor-pointer hover:bg-slate-100 transition-colors" : ""
            }`}
          >
            {hasCurrencyDropdown && (
              <span className="text-[10px] text-slate-500 font-sans leading-none">▼</span>
            )}
            <span className="text-sm font-semibold text-slate-800 font-mono">
              {currencySymbol}
            </span>
          </button>
        )}

        {/* Text Input Field */}
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 px-3 py-2.5 bg-transparent text-slate-900 font-semibold text-[15px] outline-none placeholder:text-slate-400 placeholder:font-normal"
          style={{
            fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            letterSpacing: "-0.01em",
          }}
          {...restProps}
        />

        {/* Clear Button (x in circle) */}
        {hasValue && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="p-1.5 mr-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-center cursor-pointer"
            title="Clear value"
          >
            <Icon name="cancel" size={18} fill />
          </button>
        )}

        {/* Right Dropdown Suffix (e.g. "Months ▾") */}
        {dropdownSuffix && (
          <button
            type="button"
            onClick={onDropdownClick}
            className="flex items-center gap-1 px-3 py-2 border-l border-[#e2e8f0] text-slate-700 hover:text-black font-medium text-sm transition-colors cursor-pointer bg-slate-50/50"
          >
            <span>{dropdownSuffix}</span>
            <Icon name="arrow_drop_down" size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TactileInput;
