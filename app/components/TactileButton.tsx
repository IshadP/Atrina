"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import Icon from "./Icon";

export type TactileButtonVariant = "default" | "success";
export type TactileButtonState = "idle" | "pressed" | "disabled" | "dropdown";

export interface TactileButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  /** Text or content displayed inside the button */
  children?: React.ReactNode;
  /** Visual variant theme: 'default' (white/gray) or 'success' (green) */
  variant?: TactileButtonVariant;
  /** Force a specific visual state */
  state?: TactileButtonState;
  /** Whether the button is selected/active (stays pushed down in pressed state with equal all-around border) */
  isSelected?: boolean;
  /** Text & content alignment: 'center' (default for action buttons) or 'left' (for list item cards) */
  align?: "center" | "left";
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Whether this button shows a dropdown icon arrow at the right */
  isDropdown?: boolean;
  /** Dropdown menu is currently open */
  isOpen?: boolean;
  /** Name of material symbol icon on the left */
  leftIcon?: string;
  /** Name of material symbol icon on the right */
  rightIcon?: string;
  /** Optional custom styling classes */
  className?: string;
}

/**
 * Tactile 3D Button with realistic mechanical press physics:
 * 1. Normal (Default Raised): Uplifted white cap with exposed 3D bottom ledge.
 * 2. Primary (Success Raised): Uplifted green cap with exposed green 3D bottom ledge.
 * 3. Pressed (Active/Selected): Moves down flush into base, turns green with uniform 2px border on all sides.
 * 4. Disabled: Uplifted with muted colors & disabled interaction.
 */
export const TactileButton = React.forwardRef<HTMLButtonElement, TactileButtonProps>(
  (
    {
      children = "This is going to be abutton",
      variant = "default",
      state = "idle",
      isSelected = false,
      align = "center",
      disabled = false,
      isDropdown = false,
      isOpen = false,
      leftIcon,
      rightIcon,
      className = "",
      onClick,
      ...motionProps
    },
    ref
  ) => {
    const isHardDisabled = disabled;
    const isVisuallyMuted = state === "disabled" || isHardDisabled;
    const isDown = isSelected || state === "pressed";
    const isGreen = variant === "success" || isSelected;
    const hasDropdown = isDropdown || state === "dropdown";
    const isLeftAligned = align === "left";

    // Figma exact color tokens
    const styles = isVisuallyMuted
      ? {
          baseBg: "#E5E7EB",
          capBg: "#FAFAFA",
          border: "#E0E0E0",
          text: "#AFAFAF",
          shadow: "0 2px 4px rgba(0,0,0,0.04)",
        }
      : isGreen
      ? {
          baseBg: "#5CAA46",
          capBg: "#D7EDD1",
          border: "#5CAA46",
          text: "#2B640A",
          shadow: isDown ? "0 1px 2px rgba(43, 100, 10, 0.15)" : "0 4px 10px -2px rgba(92, 170, 70, 0.35)",
        }
      : {
          baseBg: "#D3D3D3",
          capBg: "#FFFFFF",
          border: "#D3D3D3",
          text: "#333333",
          shadow: isDown ? "0 1px 2px rgba(0,0,0,0.06)" : "0 4px 10px -2px rgba(0,0,0,0.08)",
        };

    return (
      <div
        className={`relative ${className.includes("w-full") ? "flex w-full" : "inline-flex"} select-none ${isHardDisabled ? "cursor-not-allowed opacity-80" : "cursor-pointer"} ${className}`}
        style={{
          paddingBottom: "5px", // 5px 3D bottom shelf ledge exposed when uplifted
        }}
      >
        {/* 3D Base Shelf (Exposed below when button is UP, perfectly flush when button is DOWN) */}
        <div
          className="absolute inset-x-0 bottom-0 top-[5px] rounded-[10px] pointer-events-none transition-colors duration-150"
          style={{
            backgroundColor: styles.baseBg,
            boxShadow: styles.shadow,
          }}
        />

        {/* Top Button Cap */}
        <motion.button
          ref={ref}
          type="button"
          disabled={isHardDisabled}
          onClick={isHardDisabled ? undefined : onClick}
          initial={false}
          animate={{
            y: isDown ? 5 : 0, // 0 = Raised UP (Uplifted with bottom ledge), 5 = Pressed DOWN (Flush)
            transition: {
              type: "spring",
              stiffness: 700,
              damping: 28,
              mass: 0.6,
            },
          }}
          whileTap={
            !isHardDisabled && !isDown
              ? {
                  y: 5,
                  transition: { type: "spring", stiffness: 1000, damping: 20 },
                }
              : undefined
          }
          whileHover={
            !isHardDisabled && !isDown
              ? {
                  y: -1,
                  transition: { duration: 0.1 },
                }
              : undefined
          }
          transition={{
            type: "spring",
            stiffness: 700,
            damping: 28,
            mass: 0.6,
          }}
          className={`relative z-10 w-full flex items-center ${isLeftAligned ? "justify-between text-left" : "justify-center text-center"} gap-2.5 px-3.5 py-2 rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400 transition-colors ${
            isHardDisabled ? "pointer-events-none" : "active:outline-none"
          }`}
          style={{
            fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: "20px",
            letterSpacing: "0.14px",
            backgroundColor: styles.capBg,
            color: styles.text,
            border: `2px solid ${styles.border}`,
            boxShadow: isDown
              ? "inset 0 1px 2px rgba(0, 0, 0, 0.08)"
              : "inset 0 1px 0 rgba(255, 255, 255, 0.8)",
          }}
          {...motionProps}
        >
          {/* Left Icon */}
          {leftIcon && (
            <Icon
              name={leftIcon}
              size={18}
              className="shrink-0 transition-transform"
              color={styles.text}
            />
          )}

          {/* Label Content */}
          {typeof children === "string" ? (
            <span className={`truncate ${isLeftAligned ? "text-left flex-1" : "text-center"}`}>{children}</span>
          ) : (
            <div className={`w-full ${isLeftAligned ? "text-left" : "text-center flex justify-center"}`}>{children}</div>
          )}

          {/* Right Icon or Dropdown Arrow */}
          {hasDropdown ? (
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              className="flex items-center justify-center shrink-0 ml-0.5"
            >
              <Icon
                name="arrow_drop_down"
                size={20}
                className="shrink-0"
                color={styles.text}
              />
            </motion.div>
          ) : rightIcon ? (
            <Icon
              name={rightIcon}
              size={18}
              className="shrink-0 ml-0.5"
              color={styles.text}
            />
          ) : null}
        </motion.button>
      </div>
    );
  }
);

TactileButton.displayName = "TactileButton";
export default TactileButton;

