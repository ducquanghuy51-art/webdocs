import React, {useMemo} from 'react';
import {
  toRgba,
  useRenderCapabilities,
  useSafeFrame,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {useBlockType} from './blockFrame';
import type {TextSizeName} from '@webdocs/domain-visuals/contracts';

export interface KaraokeWordTiming {
  text: string;
  startFrame?: number;
  endFrame?: number;
}

export interface VideoKaraokeCaptionProps extends MotionTimingProps {
  /** Plain caption string (auto-segmented evenly over `durationFrames`) or explicit word timings. */
  text?: string;
  words?: readonly KaraokeWordTiming[];
  textSize?: TextSizeName;
  upcomingOpacity?: number;
  showBackdrop?: boolean;
  maxWidth?: number | string;
  align?: React.CSSProperties['textAlign'];
  style?: React.CSSProperties;
}

/**
 * Word-by-word synchronized caption bar with active highlight and contrast-safe backdrop.
 */
export const VideoKaraokeCaption: React.FC<VideoKaraokeCaptionProps> = ({
  text = '',
  words,
  textSize = 'subtitle',
  upcomingOpacity = 0.45,
  showBackdrop = true,
  maxWidth = 1040,
  align = 'center',
  delayFrames = 0,
  durationFrames = 90,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const fontSize = useBlockType().type[textSize];
  const {reducedMotion, quality} = useRenderCapabilities();

  const resolvedWords = useMemo(() => {
    const list: KaraokeWordTiming[] =
      words && words.length > 0
        ? [...words]
        : text
            .normalize('NFC')
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map((w) => ({text: w}));

    const total = Math.max(1, list.length);
    const step = durationFrames / total;
    return list.map((w, i) => ({
      text: w.text,
      start: w.startFrame ?? delayFrames + i * step,
      end: w.endFrame ?? delayFrames + (i + 1) * step,
    }));
  }, [words, text, delayFrames, durationFrames]);

  const activeCol = theme.colors.accent;
  const spokenCol = theme.colors.textPrimary;

  return (
    <div
      style={{
        display: 'inline-block',
        maxWidth,
        padding: showBackdrop ? '14px 24px' : 0,
        borderRadius: showBackdrop ? theme.radius.lg : 0,
        backgroundColor: showBackdrop ? toRgba(theme.colors.surface, 0.84) : 'transparent',
        border: showBackdrop ? `1px solid ${toRgba(theme.colors.border, 0.7)}` : 'none',
        textAlign: align,
        fontFamily: theme.fonts.body,
        fontSize,
        fontWeight: 600,
        lineHeight: 1.4,
        textWrap: 'balance',
        ...style,
      }}
    >
      {resolvedWords.map((w, idx) => {
        const isActive = frame >= w.start && frame < w.end;
        const isSpoken = frame >= w.end;
        return (
          <React.Fragment key={idx}>
            <span
              style={{
                display: 'inline-block',
                color: isActive ? activeCol : spokenCol,
                opacity: isActive || isSpoken ? 1 : upcomingOpacity,
                transform: isActive && !reducedMotion ? 'scale(1.06)' : 'scale(1)',
                textShadow: isActive && quality !== 'fast' ? `0 0 18px ${toRgba(activeCol, 0.4)}` : 'none',
              }}
            >
              {w.text}
            </span>
            {idx < resolvedWords.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </div>
  );
};
