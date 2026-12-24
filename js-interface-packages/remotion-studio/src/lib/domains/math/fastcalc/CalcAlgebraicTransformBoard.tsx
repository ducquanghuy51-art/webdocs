import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';

export interface AlgebraicTransformStep {
  /** LaTeX expression at this step. */
  expressionLatex: string;
  /** Optional transformation rule badge (e.g., "Chuyển vế", "Nhân liên hợp", "Vieta"). */
  ruleLabel?: string;
}

export interface CalcAlgebraicTransformBoardProps extends MotionTimingProps {
  /** Ordered sequence of algebraic transformation steps. */
  steps: AlgebraicTransformStep[];
  /** Frames between consecutive steps (default `18`). */
  staggerFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const CalcAlgebraicTransformBoard: React.FC<
  CalcAlgebraicTransformBoardProps
> = ({
  steps,
  staggerFrames = 18,
  delayFrames = 0,
  durationFrames = 16,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();

  if (steps.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: 24,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.9),
        border: `1.5px solid ${toRgba(theme.colors.border, 0.9)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        ...style,
      }}
    >
      {steps.map((step, idx) => {
        const start = delayFrames + idx * staggerFrames;
        const local = frame - start;
        const p =
          durationFrames > 0
            ? interpolate(local, [0, durationFrames], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : local >= 0
              ? 1
              : 0;
        const isLast = idx === steps.length - 1;
        const translateY = (1 - p) * 10;

        return (
          <div
            key={`alg-step-${idx}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              opacity: p,
              transform: `translateY(${translateY.toFixed(2)}px)`,
            }}
          >
            {idx > 0 && step.ruleLabel && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  paddingLeft: 14,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    color: resolvedAccent,
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  ↓
                </span>
                <span
                  style={{
                    padding: '2px 10px',
                    borderRadius: 999,
                    backgroundColor: toRgba(resolvedAccent, 0.14),
                    border: `1px solid ${toRgba(resolvedAccent, 0.35)}`,
                    color: resolvedAccent,
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {step.ruleLabel}
                </span>
              </div>
            )}

            <div
              style={{
                padding: '10px 16px',
                borderRadius: theme.layout.radiusMd,
                backgroundColor: isLast
                  ? toRgba(theme.colors.success, 0.12)
                  : toRgba(theme.colors.surface, 0.75),
                border: `1px solid ${
                  isLast
                    ? toRgba(theme.colors.success, 0.45)
                    : toRgba(theme.colors.border, 0.7)
                }`,
              }}
            >
              <Latex
                latex={step.expressionLatex}
                fontSize={24}
                color={theme.colors.textPrimary}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
