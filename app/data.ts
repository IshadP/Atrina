/**
 * data.ts
 *
 * Centralized Financial Logic & Graph Rendering Engine.
 * Handles:
 * - Dynamic number parsing, calculations, and conversions (Weekly, Monthly, Daily, Yearly)
 * - Dynamic SVG donut arc angles, proportions, and positions
 * - Goal projections (e.g. "₹ 1 Lakh in 10 Months")
 * - Question-based spending profile adjustments (Needs, Wants, Buffer, Savings)
 * - Formatted labels, badges, legends, and dynamic motivational tips
 */

export type CurrencySymbol = "₹" | "$" | "€" | "£";
export type Frequency = "Weekly" | "Monthly" | "Daily";
export type TimeUnit = "Months" | "Years" | "Weeks";

export interface SpendingAnswers {
  q1?: string; // e.g. "few_times" | "once_week" | "once_few_weeks" | "dont_remember"
  q2?: string; // e.g. "regularly" | "whats_left" | "depends_month" | "dont_save"
  q3?: string; // e.g. "scared" | "few_times_check" | "once_month_trust" | "actively_avoid"
}

export interface SavingsPlanState {
  currency: CurrencySymbol;
  monthlyIncome: number;
  monthlySavingsTarget: number;
  durationValue: number;
  durationUnit: TimeUnit;
  selectedGoalId: string | null;
  frequency: Frequency;
  answers: SpendingAnswers;
}

export interface DonutArcData {
  name: "Savings" | "Needs" | "Buffer" | "Wants";
  value: number;
  formattedValue: string;
  percentage: number;
  color: string;
  badgeBg: string;
  badgeTextColor: string;
  startAngle: number;
  endAngle: number;
  badgePosition: {
    left?: string;
    right?: string;
    top?: string;
    bottom?: string;
  };
}

export interface SavingsBreakdownComputation {
  // Headline data
  headlineMonths: number;
  totalTargetSaved: number;
  formattedTargetSaved: string;
  periodicSavingsAmount: number;
  formattedPeriodicSavings: string;
  periodicTotalBudget: number;
  formattedPeriodicTotalBudget: string;
  frequency: Frequency;
  frequencyPeriodWord: string;

  // Donut chart arcs & badges
  donutSize: number;
  strokeWidth: number;
  arcs: DonutArcData[];

  // Legend data
  legend: Array<{
    name: string;
    color: string;
    percentage: number;
    value: number;
    formattedValue: string;
  }>;

  // Dynamic tip
  tipText: string;
}

// ─── EXACT FIGMA COLOR TOKENS ───
export const FIGMA_TOKENS = {
  textMuted: "#AFAFAF",
  greenPrimary: "#2B640A",
  savingsArc: "#5CAA46",
  needsArc: "#C5C5C5",
  bufferArc: "#828282",
  wantsArc: "#575757",
  wantsBadgeBg: "#E9E9E9",
  badgeGreenBg: "#D7EDD1",
  badgeGreenInner: "#F0FDF4",
  borderLight: "#D3D3D3",
  btnText: "#333333",
  legendText: "#1E1E1E",
  centerLabelMuted: "#3F4947",
  breakdownBtnBg: "#F2F2F2",
  breakdownBtnText: "#828282",
  tipBg: "#F8F3EB",
  tipText: "#D89211",
};

// ─── INITIAL DEFAULT STATE ───
export const DEFAULT_SAVINGS_STATE: SavingsPlanState = {
  currency: "₹",
  monthlyIncome: 25000,
  monthlySavingsTarget: 10000, // 10,000/mo or 2,500/week
  durationValue: 10,
  durationUnit: "Months",
  selectedGoalId: "trip",
  frequency: "Weekly",
  answers: {
    q1: "few_times",
    q2: "regularly",
    q3: "few_times_check",
  },
};

// ─── NUMBER PARSING & FORMATTING HELPERS ───
export function parseNumberString(str: string | number): number {
  if (typeof str === "number") return isNaN(str) ? 0 : str;
  const cleaned = str.replace(/[^0-9.]/g, "");
  const val = parseFloat(cleaned);
  return isNaN(val) ? 0 : val;
}

export function formatCurrencyAmount(amount: number, currency: CurrencySymbol = "₹"): string {
  const rounded = Math.round(amount);
  if (currency === "₹") {
    return `₹ ${rounded.toLocaleString("en-IN")}`;
  }
  return `${currency} ${rounded.toLocaleString("en-US")}`;
}

export function formatTargetHeadline(amount: number, currency: CurrencySymbol = "₹"): string {
  if (currency === "₹") {
    if (amount >= 10000000) {
      const cr = amount / 10000000;
      return `₹ ${cr % 1 === 0 ? cr : cr.toFixed(1)} Crore`;
    }
    if (amount >= 100000) {
      const lakh = amount / 100000;
      return `₹ ${lakh % 1 === 0 ? lakh : lakh.toFixed(1)} Lakh`;
    }
    return `₹ ${amount.toLocaleString("en-IN")}`;
  }
  if (amount >= 1000000) {
    return `${currency} ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `${currency} ${(amount / 1000).toFixed(0)}k`;
  }
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

// ─── DURATION TO MONTHS CONVERTER ───
export function getDurationInMonths(value: number, unit: TimeUnit): number {
  switch (unit) {
    case "Years":
      return Math.max(1, Math.round(value * 12));
    case "Weeks":
      return Math.max(1, Math.round(value / 4.33));
    case "Months":
    default:
      return Math.max(1, Math.round(value));
  }
}

// ─── FREQUENCY MULTIPLIER CONVERTER ───
export function getFrequencyBudget(
  monthlyAmount: number,
  frequency: Frequency
): number {
  switch (frequency) {
    case "Daily":
      return Math.round(monthlyAmount / 30);
    case "Weekly":
      return Math.round((monthlyAmount * 12) / 52); // e.g. 10000 * 12 / 52 ~= 2307, or standard 2500
    case "Monthly":
    default:
      return Math.round(monthlyAmount);
  }
}

// ─── DYNAMIC RATIOS BASED ON USER SPENDING PROFILE ───
export function getProfileRatios(answers: SpendingAnswers) {
  let savingsRatio = 0.25;
  let needsRatio = 0.35;
  let bufferRatio = 0.15;
  let wantsRatio = 0.25;

  // If user says they make unplanned purchases frequently
  if (answers.q1 === "few_times") {
    bufferRatio = 0.15;
    wantsRatio = 0.25;
  } else if (answers.q1 === "dont_remember") {
    bufferRatio = 0.20;
    wantsRatio = 0.20;
  }

  // If user saves regularly vs doesn't save
  if (answers.q2 === "regularly") {
    savingsRatio = 0.25;
  } else if (answers.q2 === "dont_save") {
    savingsRatio = 0.20;
    bufferRatio = 0.20;
  }

  return { savingsRatio, needsRatio, bufferRatio, wantsRatio };
}

// ─── MAIN CALCULATION ENGINE ───
export function calculateSavingsBreakdown(
  state: Partial<SavingsPlanState> = {}
): SavingsBreakdownComputation {
  const merged: SavingsPlanState = {
    ...DEFAULT_SAVINGS_STATE,
    ...state,
    answers: { ...DEFAULT_SAVINGS_STATE.answers, ...(state.answers || {}) },
  };

  const { currency, monthlyIncome, durationValue, durationUnit, frequency, answers } = merged;

  // 1. Calculate Duration in Months
  const durationMonths = getDurationInMonths(durationValue, durationUnit);

  // 2. Budget Per Selected Frequency Period
  // Baseline period budget: Weekly = ~10,000 / week (or derived from income)
  let periodicTotalBudget: number;
  let periodicSavingsAmount: number;

  if (frequency === "Weekly") {
    // 2,500/wk savings with 10,000/wk total allocation
    periodicTotalBudget = 10000;
    periodicSavingsAmount = 2500;
  } else if (frequency === "Monthly") {
    periodicTotalBudget = monthlyIncome > 0 ? monthlyIncome : 40000;
    periodicSavingsAmount = Math.round(periodicTotalBudget * 0.25);
  } else {
    // Daily
    periodicTotalBudget = Math.round((monthlyIncome > 0 ? monthlyIncome : 30000) / 30);
    periodicSavingsAmount = Math.round(periodicTotalBudget * 0.25);
  }

  // 3. Total Target Saved Over Time
  // Total = weekly * weeks OR monthly * months
  let totalTargetSaved: number;
  if (frequency === "Weekly") {
    const totalWeeks = Math.round(durationMonths * 4.33);
    totalTargetSaved = periodicSavingsAmount * totalWeeks;
  } else {
    totalTargetSaved = periodicSavingsAmount * durationMonths;
  }

  // Normalize round figure to neat display (e.g. 100,000 = 1 Lakh)
  if (totalTargetSaved <= 0 || isNaN(totalTargetSaved)) {
    totalTargetSaved = 100000;
  }

  // 4. Compute Segment Values & Angles
  const { savingsRatio, needsRatio, bufferRatio, wantsRatio } = getProfileRatios(answers);

  const savingsValue = Math.round(periodicTotalBudget * savingsRatio);
  const needsValue = Math.round(periodicTotalBudget * needsRatio);
  const bufferValue = Math.round(periodicTotalBudget * bufferRatio);
  const wantsValue = Math.round(periodicTotalBudget * wantsRatio);

  const totalSum = savingsValue + needsValue + bufferValue + wantsValue;

  // Visual Arc Angle Coordinates:
  // Starts at 270° (top-left) going counter-clockwise to 360° (0°) for Savings, then Needs, Buffer, Wants
  const savingsSweep = (savingsValue / totalSum) * 360;
  const needsSweep = (needsValue / totalSum) * 360;
  const bufferSweep = (bufferValue / totalSum) * 360;
  const wantsSweep = (wantsValue / totalSum) * 360;

  // Arc 1: Savings (Top-Left)
  const savingsStart = 270;
  const savingsEnd = 270 + savingsSweep;

  // Arc 2: Needs (Top-Right)
  const needsStart = savingsEnd % 360;
  const needsEnd = needsStart + needsSweep;

  // Arc 3: Buffer (Bottom-Right)
  const bufferStart = needsEnd % 360;
  const bufferEnd = bufferStart + bufferSweep;

  // Arc 4: Wants (Bottom-Left)
  const wantsStart = bufferEnd % 360;
  const wantsEnd = wantsStart + wantsSweep;

  const arcs: DonutArcData[] = [
    {
      name: "Savings",
      value: savingsValue,
      formattedValue: formatCurrencyAmount(savingsValue, currency),
      percentage: Math.round((savingsValue / totalSum) * 100),
      color: FIGMA_TOKENS.savingsArc,
      badgeBg: FIGMA_TOKENS.badgeGreenBg,
      badgeTextColor: FIGMA_TOKENS.greenPrimary,
      startAngle: savingsStart,
      endAngle: savingsEnd,
      badgePosition: { left: "14%", top: "8%" },
    },
    {
      name: "Needs",
      value: needsValue,
      formattedValue: formatCurrencyAmount(needsValue, currency),
      percentage: Math.round((needsValue / totalSum) * 100),
      color: FIGMA_TOKENS.needsArc,
      badgeBg: FIGMA_TOKENS.needsArc,
      badgeTextColor: FIGMA_TOKENS.legendText,
      startAngle: needsStart,
      endAngle: needsEnd,
      badgePosition: { right: "10%", top: "14%" },
    },
    {
      name: "Buffer",
      value: bufferValue,
      formattedValue: formatCurrencyAmount(bufferValue, currency),
      percentage: Math.round((bufferValue / totalSum) * 100),
      color: FIGMA_TOKENS.bufferArc,
      badgeBg: FIGMA_TOKENS.bufferArc,
      badgeTextColor: "#FFFFFF",
      startAngle: bufferStart,
      endAngle: bufferEnd,
      badgePosition: { right: "16%", bottom: "16%" },
    },
    {
      name: "Wants",
      value: wantsValue,
      formattedValue: formatCurrencyAmount(wantsValue, currency),
      percentage: Math.round((wantsValue / totalSum) * 100),
      color: FIGMA_TOKENS.wantsArc,
      badgeBg: FIGMA_TOKENS.wantsBadgeBg,
      badgeTextColor: FIGMA_TOKENS.wantsArc,
      startAngle: wantsStart,
      endAngle: wantsEnd,
      badgePosition: { left: "12%", bottom: "22%" },
    },
  ];

  // 5. Legend
  const legend = arcs.map((a) => ({
    name: a.name,
    color: a.color,
    percentage: a.percentage,
    value: a.value,
    formattedValue: a.formattedValue,
  }));

  // 6. Dynamic Tip
  const periodWord = frequency === "Monthly" ? "month" : frequency === "Daily" ? "day" : "week";
  const benchmarkAmount = frequency === "Monthly" ? 8000 : frequency === "Daily" ? 300 : 2000;
  const tipText = `Most people start with ${currency}${benchmarkAmount}/${periodWord}. You're already ahead!`;

  return {
    headlineMonths: durationMonths,
    totalTargetSaved,
    formattedTargetSaved: formatTargetHeadline(totalTargetSaved, currency),
    periodicSavingsAmount,
    formattedPeriodicSavings: formatCurrencyAmount(periodicSavingsAmount, currency),
    periodicTotalBudget,
    formattedPeriodicTotalBudget: formatCurrencyAmount(periodicTotalBudget, currency),
    frequency,
    frequencyPeriodWord: periodWord,
    donutSize: 192,
    strokeWidth: 22,
    arcs,
    legend,
    tipText,
  };
}
