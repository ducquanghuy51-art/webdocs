import React from 'react';
import {
  toRgba,
  useRenderCapabilities,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export type TimecodeMode = 'stopwatch' | 'countdown' | 'step';

export interface TimecodeCounterProps extends MotionTimingProps {
  mode?: TimecodeMode;
  /** Starting seconds (for `'countdown'`) or total steps (for `'step'`). */
  startSeconds?: number;
  /** Total steps when `mode="step"`. */
  totalSteps?: number;
  /** Current step when `mode="step"` (auto-advances over `durationFrames` if omitted). */
  currentStep?: number;
  showMilliseconds?: boolean;
  showProgressBar?: boolean;
  label?: string;
  fontSize?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export function formatTimecode(seconds: number, showMs: boolean): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const centis = Math.floor((safe - Math.floor(safe)) * 100);
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (!showMs) return `${mm}:${ss}`;
  return `${mm}:${ss}.${String(centis).padStart(2, '0')}`;
}

/**
 * Tabular-numeral timer, countdown, or step progress counter with optional progress bar.
 */
export const TimecodeCounter: React.FC<TimecodeCounterProps> = ({
  mode = 'stopwatch',
  startSeconds = 30,
  totalSteps = 10,
  currentStep,
  showMilliseconds = true,
  showProgressBar = true,
  label,
  fontSize = 36,
  accentColor,
  delayFrames = 0,
  durationFrames = 120,
  style,
}) => {
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const theme = useVideoTheme();
  const {reducedMotion, staticBehavior} = useRenderCapabilities();

  const localFrame = Math.max(0, frame - delayFrames);
  const elapsedSec = reducedMotion || staticBehavior === 'final' ? durationFrames / Math.max(1, fps) : localFrame / Math.max(1, fps);
  const progress =
    reducedMotion || staticBehavior === 'final'
      ? 1
      : Math.max(0, Math.min(1, localFrame / Math.max(1, durationFrames)));

  let displayValue = '';
  let barRatio = progress;

  if (mode === 'stopwatch') {
    displayValue = formatTimecode(elapsedSec, showMilliseconds);
  } else if (mode === 'countdown') {
    const remaining = Math.max(0, startSeconds - elapsedSec);
    displayValue = formatTimecode(remaining, showMilliseconds);
    barRatio = startSeconds > 0 ? remaining / startSeconds : 0;
  } else {
    const safeTotal = Math.max(1, totalSteps);
    const step =
      currentStep !== undefined
        ? Math.max(1, Math.min(safeTotal, currentStep))
        : Math.max(1, Math.min(safeTotal, Math.floor(progress * safeTotal) + 1));
    displayValue = `${String(step).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
    barRatio = step / safeTotal;
  }

  const accent = accentColor ?? theme.colors.accent;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        gap: 8,
        padding: '10px 18px',
        borderRadius: 12,
        backgroundColor: toRgba(theme.colors.surface, 0.85),
        border: `1px solid ${toRgba(theme.colors.border, 0.8)}`,
        minWidth: 180,
        ...style,
      }}
    >
      {label ? (
        <div
          style={{
            fontFamily: theme.typography.fontFamily,
            fontSize: 14,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            color: theme.colors.textMuted,
          }}
        >
          {label}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: theme.typography.monoFamily,
          fontSize,
          fontWeight: 700,
          fontVariantNumeric: 'tabular-nums',
          color: theme.colors.textPrimary,
          lineHeight: 1.1,
        }}
      >
        {displayValue}
      </div>
      {showProgressBar ? (
        <div
          style={{
            height: 4,
            width: '100%',
            borderRadius: 999,
            backgroundColor: toRgba(accent, 0.2),
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(Math.max(0, Math.min(1, barRatio)) * 100).toFixed(1)}%`,
              backgroundColor: accent,
              borderRadius: 999,
            }}
          />
        </div>
      ) : null}
    </div>
  );
};
