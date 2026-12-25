import React from 'react';
import {toRgba, useVideoTheme} from '@lib/core';
import {Latex} from '@lib/primitives';

export interface MathStepRowProps {
  index: number;
  latex: string;
  badgeText?: string;
  opacity: number;
  translateY?: number;
  isActive?: boolean;
  accentColor?: string;
  fontSize?: number;
}

/**
 * Shared animated algebraic/derivation step row used across math transformation boards.
 */
export const MathStepRow: React.FC<MathStepRowProps> = ({
  index,
  latex,
  badgeText,
  opacity,
  translateY = 0,
  isActive = false,
  accentColor,
  fontSize = 30,
}) => {
  const theme = useVideoTheme();
  const accent = accentColor ?? theme.colors.accent;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '12px 18px',
        borderRadius: theme.layout.radiusMd,
        backgroundColor: isActive ? toRgba(accent, 0.14) : theme.colors.surfaceOverlay,
        border: `1.5px solid ${isActive ? toRgba(accent, 0.55) : theme.colors.border}`,
        opacity,
        transform: `translateY(${translateY.toFixed(2)}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 14, minWidth: 0}}>
        <span
          style={{
            minWidth: 28,
            height: 28,
            borderRadius: 999,
            backgroundColor: toRgba(accent, 0.16),
            color: accent,
            fontFamily: theme.typography.monoFamily,
            fontSize: 14,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {index + 1}
        </span>
        <Latex latex={latex} fontSize={fontSize} color={theme.colors.textPrimary} />
      </div>
      {badgeText ? (
        <span
          style={{
            padding: '4px 12px',
            borderRadius: 999,
            backgroundColor: toRgba(accent, 0.14),
            color: accent,
            fontFamily: theme.typography.fontFamily,
            fontSize: 16,
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          {badgeText}
        </span>
      ) : null}
    </div>
  );
};
