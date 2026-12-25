import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useRenderCapabilities,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';

export interface GeoTheoremBadgeProps extends MotionTimingProps {
  /** Verification result from `fastgeo` predicates (`isCollinear`, `isConcyclic`, `assertRelation`, etc.). */
  passed: boolean;
  /** Short plain-text statement of the verified relation. */
  label?: string;
  /** Optional LaTeX statement rendered with `<Latex />` (preferred for math expressions). */
  labelLatex?: string;
  /** Optional secondary LaTeX expression (e.g., computed power or invariant value). */
  detailLatex?: string;
  /** Override badge accent color (defaults to `theme.colors.tones.success.ink` / `theme.colors.tones.danger.ink`). */
  accentColor?: string;
  style?: React.CSSProperties;
}

export const GeoTheoremBadge: React.FC<GeoTheoremBadgeProps> = ({
  passed,
  label,
  labelLatex,
  detailLatex,
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {quality} = useRenderCapabilities();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  if (progress <= 0.002) {
    return null;
  }

  const tone = accentColor ?? (passed ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink);
  const translateY = (1 - progress) * 10;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 16px',
        borderRadius: theme.radius.md,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba(tone, 0.55)}`,
        boxShadow: quality === 'fast' ? 'none' : theme.effects.elevationShadows.sm,
        color: theme.colors.textPrimary,
        fontFamily: theme.fonts.body,
        opacity: progress,
        transform: `translateY(${translateY.toFixed(2)}px)`,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 26,
          height: 26,
          borderRadius: 999,
          backgroundColor: toRgba(tone, 0.18),
          border: `1px solid ${toRgba(tone, 0.45)}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {passed ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={tone}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={tone}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        )}
      </span>

      <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.25,
            color: theme.colors.textPrimary,
          }}
        >
          {labelLatex ? (
            <Latex latex={labelLatex} fontSize={22} color={theme.colors.textPrimary} />
          ) : (
            label ?? (passed ? 'Đã kiểm chứng' : 'Chưa thỏa mãn')
          )}
        </div>
        {detailLatex && (
          <div style={{fontSize: 18, color: tone, lineHeight: 1.2}}>
            <Latex latex={detailLatex} fontSize={18} color={tone} />
          </div>
        )}
      </div>
    </div>
  );
};
