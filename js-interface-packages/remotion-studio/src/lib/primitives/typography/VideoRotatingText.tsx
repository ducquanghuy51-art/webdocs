import React from 'react';
import {
  applyEasing,
  toRgba,
  useRenderCapabilities,
  useSafeFrame,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {useBlockType} from './blockFrame';
import type {TextSizeName} from '@webdocs/domain-visuals/contracts';
import type {Tone} from '@webdocs/scene-renderer/theme';

export type VideoRotatingTextTransition = 'slide-up' | 'flip' | 'fade-scale';

export interface VideoRotatingTextProps extends MotionTimingProps {
  prefix?: string;
  words: readonly string[];
  suffix?: string;
  /** Frames each word stays visible before transitioning (default `36`). */
  holdFrames?: number;
  transitionFrames?: number;
  transitionPreset?: VideoRotatingTextTransition;
  textSize?: TextSizeName;
  /** Sắc thái của cụm từ đang đổi; bỏ trống thì dùng màu nhấn của theme. */
  tone?: Tone;
  style?: React.CSSProperties;
}

/**
 * In-place rotating phrase headline for cycling concepts within a fixed sentence frame.
 */
export const VideoRotatingText: React.FC<VideoRotatingTextProps> = ({
  prefix = '',
  words,
  suffix = '',
  holdFrames = 36,
  transitionFrames = 12,
  transitionPreset = 'slide-up',
  textSize = 'subtitle',
  tone,
  delayFrames = 0,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const fontSize = useBlockType().type[textSize];
  const {reducedMotion} = useRenderCapabilities();

  const safeWords = words.length > 0 ? words : [''];
  const cycleFrames = Math.max(1, holdFrames + transitionFrames);
  const localFrame = Math.max(0, frame - delayFrames);
  const rawIdx = Math.floor(localFrame / cycleFrames);
  const idx = rawIdx % safeWords.length;
  const inCycle = localFrame % cycleFrames;

  const isEntering = !reducedMotion && inCycle < transitionFrames && rawIdx > 0;
  const t = isEntering ? applyEasing(inCycle / transitionFrames, 'editorialOut') : 1;

  const accent = tone ? theme.colors.tones[tone].ink : theme.colors.accent;
  const textCol = theme.colors.textPrimary;

  let slotStyle: React.CSSProperties = {opacity: t};
  if (reducedMotion) {
    slotStyle = {opacity: 1};
  } else if (transitionPreset === 'slide-up') {
    slotStyle = {
      opacity: t,
      transform: `translateY(${((1 - t) * 18).toFixed(2)}px)`,
    };
  } else if (transitionPreset === 'flip') {
    slotStyle = {
      opacity: t,
      transform: `perspective(420px) rotateX(${((1 - t) * 75).toFixed(1)}deg)`,
    };
  } else {
    slotStyle = {
      opacity: t,
      transform: `scale(${(0.86 + 0.14 * t).toFixed(3)})`,
    };
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: 10,
        fontFamily: theme.fonts.body,
        fontSize,
        fontWeight: 600,
        color: textCol,
        lineHeight: 1.3,
        ...style,
      }}
    >
      {prefix ? <span>{prefix}</span> : null}
      <span
        style={{
          display: 'inline-block',
          padding: '2px 14px',
          borderRadius: theme.radius.md,
          backgroundColor: toRgba(accent, 0.16),
          color: accent,
          overflow: 'hidden',
          ...slotStyle,
        }}
      >
        {safeWords[idx]}
      </span>
      {suffix ? <span>{suffix}</span> : null}
    </div>
  );
};
