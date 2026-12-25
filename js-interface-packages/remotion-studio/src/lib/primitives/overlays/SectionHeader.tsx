import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface SectionHeaderProps extends MotionTimingProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  kicker?: React.ReactNode;
  /** Optional section number badge (e.g. `"01"`, `"Phần 2"`). */
  stepBadge?: string;
  align?: 'left' | 'center';
  showAccentRule?: boolean;
  accentColor?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}

/**
 * Compact scene/section header with animated accent rule for placing above charts, code, or diagrams.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  kicker,
  stepBadge,
  align = 'left',
  showAccentRule = true,
  accentColor,
  fontSize = 42,
  delayFrames = 0,
  durationFrames = 22,
  style,
}) => {
  const theme = useVideoTheme();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });
  const {progress: ruleProgress} = useMotionProgress({
    delayFrames: delayFrames + 6,
    durationFrames: 20,
    easing: 'editorialOut',
  });

  const accent = accentColor ?? theme.colors.accent;
  const isCenter = align === 'center';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCenter ? 'center' : 'flex-start',
        textAlign: align,
        gap: theme.layout.spacing.s2,
        opacity: progress,
        transform: `translateY(${((1 - progress) * 12).toFixed(2)}px)`,
        ...style,
      }}
    >
      {kicker || stepBadge ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {stepBadge ? (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                backgroundColor: toRgba(accent, 0.16),
                color: theme.colors.textPrimary,
                fontFamily: theme.typography.monoFamily,
                fontVariantNumeric: 'tabular-nums',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {stepBadge}
            </span>
          ) : null}
          {kicker ? (
            <span
              style={{
                fontFamily: theme.typography.fontFamily,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: accent,
              }}
            >
              {kicker}
            </span>
          ) : null}
        </div>
      ) : null}

      <h2
        style={{
          margin: 0,
          fontFamily: theme.typography.fontFamily,
          fontSize,
          fontWeight: 700,
          lineHeight: theme.typography.lineHeights.heading,
          letterSpacing: theme.typography.letterSpacings.heading,
          textWrap: 'balance',
          maxWidth: `${theme.typography.measureMaxCh}ch`,
          color: theme.colors.textPrimary,
        }}
      >
        {title}
      </h2>

      {showAccentRule ? (
        <div
          style={{
            width: Math.round(96 * ruleProgress),
            height: 4,
            borderRadius: 999,
            backgroundColor: accent,
            marginTop: 2,
          }}
        />
      ) : null}

      {subtitle ? (
        <p
          style={{
            margin: 0,
            fontFamily: theme.typography.fontFamily,
            fontSize: Math.round(fontSize * 0.56),
            lineHeight: theme.typography.lineHeights.body,
            textWrap: 'pretty',
            color: theme.colors.textSecondary,
            maxWidth: `${theme.typography.measureMaxCh}ch`,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};
