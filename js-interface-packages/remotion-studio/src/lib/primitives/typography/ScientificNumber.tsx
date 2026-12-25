import React from 'react';
import {
  useMotionProgress,
  useVideoTheme,
  type EasingPreset,
  type MotionTimingProps,
  type StaticBehavior,
} from '@lib/core';
import {Latex} from './Latex';

export type ScientificNumberMode =
  | 'scientific'
  | 'uncertainty'
  | 'range'
  | 'standard';

export interface ScientificNumberProps extends MotionTimingProps {
  from?: number;
  to: number;
  mode?: ScientificNumberMode;
  /** Significant decimals for mantissa or value (default `2`). */
  decimals?: number;
  /** Fixed base-10 exponent in `'scientific'` mode; auto-computed if omitted. */
  exponent?: number;
  /** Uncertainty `±` value at start (for `'uncertainty'` mode). */
  uncertaintyFrom?: number;
  /** Uncertainty `±` value at end (for `'uncertainty'` mode). */
  uncertaintyTo?: number;
  /** Upper bound for `'range'` mode `[to, rangeEnd]`. */
  rangeEnd?: number;
  /** SI unit rendered upright via `\\mathrm{...}` (e.g. `'m/s^2'`, `'J'`). */
  unit?: string;
  fontSize?: number;
  color?: string;
  easing?: EasingPreset;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

function splitScientific(value: number, fixedExp?: number): {mantissa: number; exp: number} {
  if (!Number.isFinite(value) || value === 0) {
    return {mantissa: 0, exp: fixedExp ?? 0};
  }
  const exp =
    fixedExp !== undefined ? fixedExp : Math.floor(Math.log10(Math.abs(value)));
  const mantissa = value / Math.pow(10, exp);
  return {mantissa, exp};
}

/**
 * Formats a number in scientific notation, measurement with `±` uncertainty, or interval `[a, b]` using LaTeX.
 */
export function buildScientificLatex(params: {
  value: number;
  mode: ScientificNumberMode;
  decimals: number;
  exponent?: number;
  uncertainty?: number;
  rangeEnd?: number;
  unit?: string;
}): string {
  const {value, mode, decimals, exponent, uncertainty, rangeEnd, unit} = params;
  const safeDec = Math.max(0, Math.min(6, Math.round(decimals)));
  const unitTex = unit ? `\\;\\mathrm{${unit}}` : '';

  if (mode === 'scientific') {
    const {mantissa, exp} = splitScientific(value, exponent);
    const mantStr = mantissa.toFixed(safeDec);
    if (exp === 0) {
      return `${mantStr}${unitTex}`;
    }
    return `${mantStr} \\times 10^{${exp}}${unitTex}`;
  }

  if (mode === 'uncertainty') {
    const valStr = value.toFixed(safeDec);
    const uncStr = (uncertainty ?? 0).toFixed(safeDec);
    if (unitTex) {
      return `(${valStr} \\pm ${uncStr})${unitTex}`;
    }
    return `${valStr} \\pm ${uncStr}`;
  }

  if (mode === 'range') {
    const lowStr = value.toFixed(safeDec);
    const highStr = (rangeEnd ?? value).toFixed(safeDec);
    return `[${lowStr},\\; ${highStr}]${unitTex}`;
  }

  return `${value.toFixed(safeDec)}${unitTex}`;
}

/**
 * Animated scientific quantity supporting `a × 10^n`, `±` uncertainty, ranges, and upright SI units.
 */
export const ScientificNumber: React.FC<ScientificNumberProps> = ({
  from = 0,
  to,
  mode = 'scientific',
  decimals = 2,
  exponent,
  uncertaintyFrom = 0,
  uncertaintyTo = 0,
  rangeEnd,
  unit,
  fontSize = 36,
  color,
  easing = 'editorialOut',
  staticBehavior,
  disabled = false,
  delayFrames = 0,
  durationFrames = 30,
  style,
}) => {
  const theme = useVideoTheme();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing,
    staticBehavior,
    disabled,
  });

  const currentVal = from + (to - from) * progress;
  const currentUnc = uncertaintyFrom + (uncertaintyTo - uncertaintyFrom) * progress;
  const latex = buildScientificLatex({
    value: currentVal,
    mode,
    decimals,
    exponent,
    uncertainty: currentUnc,
    rangeEnd,
    unit,
  });

  return (
    <span style={{display: 'inline-block', fontVariantNumeric: 'tabular-nums', ...style}}>
      <Latex
        latex={latex}
        fontSize={fontSize}
        color={color ?? theme.colors.textPrimary}
      />
    </span>
  );
};
