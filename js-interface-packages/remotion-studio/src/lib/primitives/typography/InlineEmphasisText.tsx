import React, {useMemo} from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export type InlineEmphasisVariant = 'marker' | 'underline' | 'glow' | 'pop';

export interface InlineEmphasisTextProps extends MotionTimingProps {
  /** Text with `[[keyword]]` markers for inline animated emphasis. */
  text: string;
  variant?: InlineEmphasisVariant;
  fontSize?: number;
  color?: string;
  emphasisColor?: string;
  /** Delay in frames before the keyword emphasis triggers (default `12`). */
  emphasisDelayFrames?: number;
  emphasisDurationFrames?: number;
  lineHeight?: number;
  align?: React.CSSProperties['textAlign'];
  style?: React.CSSProperties;
}

interface EmphasisSegment {
  text: string;
  emphasized: boolean;
}

export function parseEmphasisSegments(input: string): EmphasisSegment[] {
  const normalized = input.normalize('NFC');
  const out: EmphasisSegment[] = [];
  let cursor = 0;
  for (const m of normalized.matchAll(/\[\[([^\]]+)\]\]/g)) {
    const idx = m.index ?? 0;
    if (idx > cursor) {
      out.push({text: normalized.slice(cursor, idx), emphasized: false});
    }
    out.push({text: m[1], emphasized: true});
    cursor = idx + m[0].length;
  }
  if (cursor < normalized.length) {
    out.push({text: normalized.slice(cursor), emphasized: false});
  }
  return out;
}

/**
 * Sentence primitive with animated inline emphasis on `[[bracketed]]` keywords.
 */
export const InlineEmphasisText: React.FC<InlineEmphasisTextProps> = ({
  text,
  variant = 'marker',
  fontSize = 32,
  color,
  emphasisColor,
  emphasisDelayFrames = 12,
  emphasisDurationFrames = 18,
  lineHeight = 1.5,
  align = 'left',
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const segments = useMemo(() => parseEmphasisSegments(text), [text]);
  const {progress: textProgress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });
  const {progress: empProgress} = useMotionProgress({
    delayFrames: delayFrames + emphasisDelayFrames,
    durationFrames: emphasisDurationFrames,
    easing: 'editorialOut',
  });

  const baseColor = color ?? theme.colors.textPrimary;
  const empColor = emphasisColor ?? theme.colors.accent;

  return (
    <div
      style={{
        fontFamily: theme.typography.fontFamily,
        fontSize,
        lineHeight: lineHeight ?? theme.typography.lineHeights.body,
        textWrap: 'pretty',
        color: baseColor,
        textAlign: align,
        opacity: textProgress,
        ...style,
      }}
    >
      {segments.map((seg, i) => {
        if (!seg.emphasized) {
          return <React.Fragment key={i}>{seg.text}</React.Fragment>;
        }
        if (variant === 'marker') {
          const pct = (empProgress * 100).toFixed(1);
          return (
            <span
              key={i}
              style={{
                fontWeight: 700,
                padding: '1px 6px',
                borderRadius: 6,
                backgroundImage: `linear-gradient(90deg, ${toRgba(empColor, 0.28)} ${pct}%, transparent ${pct}%)`,
                color: empProgress > 0.3 ? empColor : baseColor,
              }}
            >
              {seg.text}
            </span>
          );
        }
        if (variant === 'underline') {
          return (
            <span
              key={i}
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: empProgress > 0.2 ? empColor : baseColor,
              }}
            >
              {seg.text}
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 2,
                  height: 3.5,
                  width: `${(empProgress * 100).toFixed(1)}%`,
                  borderRadius: 999,
                  backgroundColor: empColor,
                }}
              />
            </span>
          );
        }
        if (variant === 'glow') {
          return (
            <span
              key={i}
              style={{
                fontWeight: 700,
                color: empColor,
                textShadow: `0 0 ${(empProgress * 16).toFixed(1)}px ${toRgba(empColor, 0.65)}`,
              }}
            >
              {seg.text}
            </span>
          );
        }
        // 'pop'
        const scale = 1 + Math.sin(empProgress * Math.PI) * 0.1;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              fontWeight: 700,
              color: empColor,
              transform: `scale(${scale.toFixed(3)})`,
            }}
          >
            {seg.text}
          </span>
        );
      })}
    </div>
  );
};
