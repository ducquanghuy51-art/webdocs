import React from 'react';
import type { DerivationStepSpec } from '@webdocs/domain-visuals/typography';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import { Latex } from './Latex';

export type VideoDerivationStep = DerivationStepSpec;

export interface VideoEquationDerivationProps extends MotionTimingProps {
  steps: readonly VideoDerivationStep[];
  title?: string;
  staggerFrames?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

/**
 * Stepped algebraic equation derivation primitive for Remotion (`VideoEquationDerivation`).
 */
export const VideoEquationDerivation: React.FC<VideoEquationDerivationProps> = ({
  steps,
  title,
  delayFrames = 0,
  durationFrames = 18,
  staggerFrames = 12,
  fontSize = 28,
  style,
}) => {
  const theme = useVideoTheme();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: '18px 22px',
        borderRadius: 14,
        backgroundColor: theme.colors.surface,
        border: `1px solid ${toRgba(theme.colors.border, 0.7)}`,
        ...style,
      }}
    >
      {title ? (
        <div
          style={{
            fontFamily: theme.typography.fontFamily,
            fontSize: Math.round(fontSize * 0.78),
            fontWeight: 700,
            color: theme.colors.textSecondary,
            marginBottom: 4,
          }}
        >
          {title.normalize('NFC')}
        </div>
      ) : null}
      {steps.map((step, index) => (
        <DerivationRow
          key={index}
          index={index}
          step={step}
          fontSize={fontSize}
          delayFrames={delayFrames + index * staggerFrames}
          durationFrames={durationFrames}
        />
      ))}
    </div>
  );
};

const DerivationRow: React.FC<{
  index: number;
  step: VideoDerivationStep;
  fontSize: number;
  delayFrames: number;
  durationFrames: number;
}> = ({ index, step, fontSize, delayFrames, durationFrames }) => {
  const theme = useVideoTheme();
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 18,
        padding: '10px 14px',
        borderRadius: 10,
        opacity: progress,
        transform: `translateY(${((1 - progress) * 10).toFixed(2)}px)`,
        backgroundColor: step.highlight
          ? toRgba(theme.colors.accent, 0.14)
          : 'transparent',
        borderLeft: `3px solid ${
          step.highlight ? theme.colors.accent : 'transparent'
        }`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span
          style={{
            fontFamily: theme.typography.monoFamily,
            fontSize: Math.round(fontSize * 0.68),
            fontWeight: 700,
            color: theme.colors.textMuted,
            minWidth: 34,
          }}
        >
          ({index + 1})
        </span>
        <Latex
          latex={step.latex}
          displayMode={false}
          fontSize={fontSize}
          color={theme.colors.textPrimary}
        />
      </div>
      {step.reason ? (
        <span
          style={{
            fontFamily: theme.typography.fontFamily,
            fontSize: Math.round(fontSize * 0.68),
            color: theme.colors.textSecondary,
          }}
        >
          {step.reason.normalize('NFC')}
        </span>
      ) : null}
    </div>
  );
};
