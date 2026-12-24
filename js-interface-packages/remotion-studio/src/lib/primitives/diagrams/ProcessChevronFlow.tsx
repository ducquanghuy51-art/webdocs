import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface ProcessChevronStep {
  id?: string;
  label: string;
  detail?: string;
  active?: boolean;
}

export interface ProcessChevronFlowProps extends MotionTimingProps {
  steps: readonly ProcessChevronStep[];
  staggerFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const ProcessChevronFlow: React.FC<ProcessChevronFlowProps> = ({
  steps,
  staggerFrames = 3,
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const accent = accentColor ?? theme.colors.accent;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: theme.layout.spacing.s3,
        width: '100%',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {steps.map((step, idx) => (
        <ChevronCard
          key={step.id ?? idx}
          step={step}
          index={idx}
          isLast={idx === steps.length - 1}
          accent={accent}
          delayFrames={delayFrames + idx * staggerFrames}
          durationFrames={durationFrames}
        />
      ))}
    </div>
  );
};

const ChevronCard: React.FC<{
  step: ProcessChevronStep;
  index: number;
  isLast: boolean;
  accent: string;
  delayFrames: number;
  durationFrames: number;
}> = ({ step, index, isLast, accent, delayFrames, durationFrames }) => {
  const theme = useVideoTheme();
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        alignItems: 'center',
        gap: theme.layout.spacing.s2,
        opacity: progress,
        transform: `translateX(${((1 - progress) * -10).toFixed(2)}px)`,
      }}
    >
      <div
        style={{
          flex: 1,
          minWidth: 0,
          padding: theme.layout.spacing.s4,
          borderRadius: theme.layout.radiusMd,
          backgroundColor: step.active
            ? toRgba(accent, 0.14)
            : theme.colors.surfaceElevated,
          border: `1px solid ${step.active ? accent : theme.colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: theme.layout.spacing.s2,
        }}
      >
        <span
          style={{
            fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            color: accent,
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div
          style={{
            fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 24),
            fontWeight: 700,
            color: theme.colors.textPrimary,
            lineHeight: theme.typography.lineHeights.heading,
          }}
        >
          {step.label.normalize('NFC')}
        </div>
        {step.detail ? (
          <div
            style={{
              fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
              color: theme.colors.textSecondary,
              lineHeight: theme.typography.lineHeights.body,
            }}
          >
            {step.detail.normalize('NFC')}
          </div>
        ) : null}
      </div>
      {!isLast ? (
        <span
          aria-hidden="true"
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: theme.colors.textMuted,
            flexShrink: 0,
          }}
        >
          →
        </span>
      ) : null}
    </div>
  );
};
