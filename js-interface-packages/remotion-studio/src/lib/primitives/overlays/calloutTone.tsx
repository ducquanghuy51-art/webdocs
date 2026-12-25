import React from 'react';
import {toRgba, type VideoTheme} from '@lib/core';

export type CalloutTone =
  | 'info'
  | 'tip'
  | 'warning'
  | 'danger'
  | 'success'
  | 'theorem';

export interface ResolvedCalloutTone {
  accent: string;
  background: string;
  border: string;
  defaultLabel: string;
}

/**
 * Resolves semantic accent, surface tint, and border colors from the active VideoTheme.
 */
export function resolveCalloutToneStyle(
  theme: VideoTheme,
  tone: CalloutTone
): ResolvedCalloutTone {
  const palette = theme.colors.series;
  switch (tone) {
    case 'tip': {
      const accent = palette[1] ?? theme.colors.accent;
      return {
        accent,
        background: toRgba(accent, 0.1),
        border: toRgba(accent, 0.35),
        defaultLabel: 'Mẹo nhanh',
      };
    }
    case 'warning':
      return {
        accent: theme.colors.tones.warning.ink,
        background: toRgba(theme.colors.tones.warning.ink, 0.11),
        border: toRgba(theme.colors.tones.warning.ink, 0.38),
        defaultLabel: 'Lưu ý',
      };
    case 'danger':
      return {
        accent: theme.colors.tones.danger.ink,
        background: toRgba(theme.colors.tones.danger.ink, 0.11),
        border: toRgba(theme.colors.tones.danger.ink, 0.38),
        defaultLabel: 'Cảnh báo',
      };
    case 'success':
      return {
        accent: theme.colors.tones.success.ink,
        background: toRgba(theme.colors.tones.success.ink, 0.11),
        border: toRgba(theme.colors.tones.success.ink, 0.38),
        defaultLabel: 'Kết luận',
      };
    case 'theorem': {
      const accent = palette[2] ?? theme.colors.accent;
      return {
        accent,
        background: toRgba(accent, 0.1),
        border: toRgba(accent, 0.38),
        defaultLabel: 'Định lý',
      };
    }
    case 'info':
    default:
      return {
        accent: theme.colors.accent,
        background: toRgba(theme.colors.accent, 0.1),
        border: toRgba(theme.colors.accent, 0.35),
        defaultLabel: 'Ghi chú',
      };
  }
}

/**
 * Lightweight inline SVG icon matching each semantic CalloutTone.
 */
export const CalloutToneIcon: React.FC<{
  tone: CalloutTone;
  color: string;
  size?: number;
}> = ({tone, color, size = 20}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: {flexShrink: 0},
  };

  if (tone === 'success') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    );
  }
  if (tone === 'warning') {
    return (
      <svg {...common}>
        <path d="M12 3L2.8 19.5h18.4L12 3z" />
        <path d="M12 9.5v4.5" />
        <circle cx="12" cy="16.8" r="0.7" fill={color} />
      </svg>
    );
  }
  if (tone === 'danger') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
      </svg>
    );
  }
  if (tone === 'tip') {
    return (
      <svg {...common}>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0 0 12 3z" />
      </svg>
    );
  }
  if (tone === 'theorem') {
    return (
      <svg {...common}>
        <path d="M12 3l2.2 4.6L19 9l-3.5 3.4.8 4.9L12 15l-4.3 2.3.8-4.9L5 9l4.8-1.4L12 3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.7" fill={color} />
    </svg>
  );
};
