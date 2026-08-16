"use client";

import React, { lazy, Suspense, useMemo } from "react";

export interface IconProps {
  name: string;
  size?: number | string;
  className?: string;
  fill?: boolean;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  grade?: -25 | 0 | 200;
  opticalSize?: 20 | 24 | 40 | 48;
  color?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  title?: string;
}

/**
 * Dynamic Icon Loader Wrapper
 * Universal Material Symbol icon renderer loaded dynamically on demand.
 */
const DynamicMaterialSymbol = lazy(async () => {
  return {
    default: ({ name, fill, weight, grade, opticalSize, size, color, style, className, onClick, title }: IconProps) => {
      const fontVariationSettings = `'FILL' ${fill ? 1 : 0}, 'wght' ${weight || 400}, 'GRAD' ${grade || 0}, 'opsz' ${opticalSize || 24}`;
      const pxSize = typeof size === "number" ? `${size}px` : size || "24px";

      return (
        <span
          className={`material-symbols-outlined select-none inline-flex items-center justify-center shrink-0 leading-none transition-all duration-200 ${className || ""}`}
          style={{
            fontSize: pxSize,
            width: pxSize,
            height: pxSize,
            color: color || "currentColor",
            fontVariationSettings,
            ...style,
          }}
          onClick={onClick}
          title={title}
          aria-hidden="true"
        >
          {name}
        </span>
      );
    },
  };
});

/**
 * Universal Icon Component
 * Usage: <Icon name="smartphone" size={24} fill className="text-indigo-400" />
 */
export const Icon: React.FC<IconProps> = (props) => {
  const { size = 24, className = "" } = props;
  const pxSize = typeof size === "number" ? `${size}px` : size;

  const fallback = useMemo(
    () => (
      <span
        className={`inline-block shrink-0 rounded bg-slate-800/50 animate-pulse ${className}`}
        style={{ width: pxSize, height: pxSize }}
      />
    ),
    [pxSize, className]
  );

  return (
    <Suspense fallback={fallback}>
      <DynamicMaterialSymbol {...props} />
    </Suspense>
  );
};

export default Icon;
