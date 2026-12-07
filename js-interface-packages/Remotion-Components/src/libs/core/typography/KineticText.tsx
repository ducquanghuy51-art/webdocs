import React, {useMemo} from 'react';
import {random} from 'remotion';
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../timeline/TimelineContext';
import {
  applyEasing,
  EasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '../timeline/useMotionProgress';
import type {MotionTimingProps} from '../kernel/tokens';

export type KineticTextPreset =
  | 'mask-up'
  | 'blur-fade'
  | 'spring-pop'
  | 'wave-rise'
  | 'typewriter';

export type KineticTextSplitBy = 'word' | 'grapheme' | 'line';
export type KineticTextOrder = 'forward' | 'reverse' | 'center-out';

export interface KineticTextProps extends MotionTimingProps {
  /** Text to animate (automatically normalized to Unicode NFC to preserve Vietnamese diacritics). */
  text: string;
  /** Tokenization granularity: `'word'`, `'grapheme'`, or `'line'` (default `'word'`). */
  splitBy?: KineticTextSplitBy;
  /** Animation preset (default `'mask-up'`). */
  preset?: KineticTextPreset;
  /** Per-token stagger in frames (default `4` for word, `2` for grapheme, `8` for line). */
  staggerFrames?: number;
  /** Per-token stagger in seconds (FPS-independent). */
  staggerSec?: number;
  /** Optional bounded total reveal window in frames (distributes tokens with `lagRatio` so none overflow timeline). */
  totalRevealFrames?: number;
  /** Optional bounded total reveal window in seconds. */
  totalRevealSec?: number;
  /** Overlap ratio in `[0.01, 1]` used with `totalReveal*` (default `0.18`). */
  lagRatio?: number;
  /** Reveal cascade order (default `'forward'`). */
  order?: KineticTextOrder;
  /** Safe padding inside mask-up clip windows to protect tall Vietnamese diacritics & descenders (default `'0.16em'`). */
  overflowPadding?: string | number;
  /** Optical blur radius in px for `'blur-fade'` preset (default `10`). */
  blurPx?: number;
  /** Displays deterministic blinking cursor when `preset="typewriter"` (default `true`). */
  showCursor?: boolean;
  /** Custom cursor glyph for `'typewriter'` (default `'▎'`). */
  cursorChar?: string;
  easing?: EasingPreset;
  springPreset?: SpringPresetName;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

interface TextSegment {
  text: string;
  isWhitespace: boolean;
  animIndex: number;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const segmentGraphemes = (nfcText: string): string[] => {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locale?: string,
      options?: {granularity: 'grapheme' | 'word' | 'sentence'}
    ) => {segment: (input: string) => Iterable<{segment: string; isWordLike?: boolean}>};
  };

  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const seg = new IntlWithSegmenter.Segmenter('vi', {granularity: 'grapheme'});
    return Array.from(seg.segment(nfcText), (item) => item.segment);
  }
  return Array.from(nfcText);
};

export const segmentKineticText = (
  rawText: string,
  splitBy: KineticTextSplitBy = 'word'
): {normalized: string; segments: TextSegment[]; animatedCount: number} => {
  const normalized = rawText.normalize('NFC');
  const rawChunks: Array<{text: string; isWhitespace: boolean}> = [];

  if (splitBy === 'line') {
    const lines = normalized.split(/\r?\n/);
    lines.forEach((line, idx) => {
      rawChunks.push({text: line, isWhitespace: line.trim().length === 0});
      if (idx < lines.length - 1) {
        rawChunks.push({text: '\n', isWhitespace: true});
      }
    });
  } else if (splitBy === 'grapheme') {
    const graphemes = segmentGraphemes(normalized);
    for (const g of graphemes) {
      rawChunks.push({text: g, isWhitespace: /^\s+$/.test(g)});
    }
  } else {
    // Word splitting preserving whitespace & punctuation intact with NFC words
    const parts = normalized.split(/(\s+)/);
    for (const part of parts) {
      if (part.length === 0) continue;
      rawChunks.push({text: part, isWhitespace: /^\s+$/.test(part)});
    }
  }

  let animIdx = 0;
  const segments: TextSegment[] = rawChunks.map((chunk) => {
    if (chunk.isWhitespace) {
      return {...chunk, animIndex: -1};
    }
    const idx = animIdx;
    animIdx += 1;
    return {...chunk, animIndex: idx};
  });

  return {normalized, segments, animatedCount: animIdx};
};

const formatPaddingCss = (value: string | number | undefined): string => {
  if (value === undefined) return '0.16em';
  if (typeof value === 'number') return `${value}px`;
  return value;
};

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  splitBy = 'word',
  preset = 'mask-up',
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  staggerFrames,
  staggerSec,
  totalRevealFrames,
  totalRevealSec,
  lagRatio = 0.18,
  order = 'forward',
  overflowPadding = '0.16em',
  blurPx = 10,
  showCursor = true,
  cursorChar = '▎',
  easing,
  springPreset,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const {normalized, segments, animatedCount} = useMemo(
    () => segmentKineticText(text, splitBy),
    [text, splitBy]
  );

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;

  const fallbackStagger =
    splitBy === 'grapheme' ? 2 : splitBy === 'line' ? 8 : 4;
  const fallbackDuration =
    preset === 'typewriter' ? 2 : splitBy === 'grapheme' ? 12 : 18;

  const resolvedInitialDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: fallbackStagger,
  });
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';
  const explicitTokenDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: fallbackDuration,
  });

  const hasTotalReveal =
    typeof totalRevealFrames === 'number' || typeof totalRevealSec === 'number';
  const resolvedTotalReveal = hasTotalReveal
    ? resolveTimingFrames({
        frames: totalRevealFrames,
        seconds: totalRevealSec,
        fps,
        fallbackFrames: 30,
      })
    : 0;

  // Deterministic whole-element fallback for disabled or reducedMotion
  const reducedMotionHook = useMotionProgress({
    delayFrames: resolvedInitialDelay,
    durationFrames: 8,
    easing: 'linear',
    staticBehavior: resolvedStatic,
    disabled: disabled || !capabilities.reducedMotion,
  });

  if (disabled) {
    return (
      <div aria-label={normalized} style={style}>
        {normalized}
      </div>
    );
  }

  if (capabilities.reducedMotion) {
    return (
      <div
        aria-label={normalized}
        style={{
          ...style,
          opacity: clamp01(reducedMotionHook.progress),
        }}
      >
        <span aria-hidden="true" style={{whiteSpace: 'pre-wrap'}}>
          {normalized}
        </span>
      </div>
    );
  }

  let tokenDuration = explicitTokenDuration;
  let boundedSpan = 0;

  if (hasTotalReveal && animatedCount > 1) {
    const safeLag = Math.max(0.01, Math.min(1, lagRatio));
    if (!hasExplicitDuration) {
      tokenDuration = Math.max(
        1,
        Math.round(resolvedTotalReveal / (1 + safeLag * (animatedCount - 1)))
      );
    }
    boundedSpan = Math.max(0, resolvedTotalReveal - tokenDuration);
  } else if (hasTotalReveal && animatedCount <= 1) {
    tokenDuration = hasExplicitDuration
      ? explicitTokenDuration
      : Math.max(1, resolvedTotalReveal);
  }

  const rawRanks = Array.from({length: animatedCount}, (_, i) => {
    if (order === 'reverse') return animatedCount - 1 - i;
    if (order === 'center-out') {
      const center = (animatedCount - 1) / 2;
      return Math.abs(i - center);
    }
    return i;
  });
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;
  const rankSpan = maxRank - minRank;

  const getTokenDelay = (animIdx: number): number => {
    if (animIdx < 0 || animatedCount <= 1) return resolvedInitialDelay;
    if (hasTotalReveal) {
      const u = rankSpan > 0 ? (rawRanks[animIdx] - minRank) / rankSpan : 0;
      return Math.round(resolvedInitialDelay + u * boundedSpan);
    }
    return Math.round(resolvedInitialDelay + rawRanks[animIdx] * resolvedStagger);
  };

  const evaluateTokenProgress = (tokenDelay: number): number => {
    if (isStatic && !hasExplicitFrame) {
      return resolvedStatic === 'final' ? 1 : 0;
    }
    const localF = frame - tokenDelay;
    if (localF < 0) return 0;
    if (tokenDuration <= 0) return 1;
    const raw = clamp01(localF / tokenDuration);
    if (preset === 'typewriter') {
      return raw >= 0.5 ? 1 : 0;
    }
    const resolvedEasing: EasingPreset =
      easing ??
      (preset === 'spring-pop'
        ? 'easeOutBack'
        : preset === 'wave-rise'
          ? 'easeOutExpo'
          : 'editorialOut');
    if (resolvedEasing === 'spring') {
      return applyEasing(raw, 'easeOutBack');
    }
    return applyEasing(raw, resolvedEasing);
  };

  const padCss = formatPaddingCss(overflowPadding);
  const hasPad = padCss !== '0' && padCss !== '0px' && padCss !== '0em';
  const useBlur =
    preset === 'blur-fade' &&
    capabilities.quality !== 'fast' &&
    blurPx > 0;

  // Determine active typewriter cursor visibility deterministically
  let typingFinished = true;
  if (preset === 'typewriter' && animatedCount > 0 && !(isStatic && !hasExplicitFrame)) {
    const lastDelay = getTokenDelay(
      order === 'reverse' ? 0 : animatedCount - 1
    );
    typingFinished = frame >= lastDelay + tokenDuration;
  }
  const cursorBlink =
    isStatic && !hasExplicitFrame
      ? false
      : Math.floor(Math.max(0, frame) / 15) % 2 === 0 || !typingFinished;

  const containerStyle: React.CSSProperties = {
    display: splitBy === 'line' ? 'flex' : 'block',
    flexDirection: splitBy === 'line' ? 'column' : undefined,
    ...style,
  };

  void springPreset;
  void random;

  return (
    <div aria-label={normalized} style={containerStyle}>
      <span
        aria-hidden="true"
        style={{
          display: splitBy === 'line' ? 'flex' : 'inline',
          flexDirection: splitBy === 'line' ? 'column' : undefined,
          whiteSpace: splitBy === 'line' ? 'normal' : 'pre-wrap',
        }}
      >
        {segments.map((seg, idx) => {
          if (seg.isWhitespace) {
            if (seg.text === '\n') {
              return <br key={`br-${idx}`} />;
            }
            return (
              <span key={`ws-${idx}`} style={{whiteSpace: 'pre'}}>
                {seg.text}
              </span>
            );
          }

          const tokenDelay = getTokenDelay(seg.animIndex);
          const p = evaluateTokenProgress(tokenDelay);
          const clampedP = clamp01(p);

          if (preset === 'typewriter') {
            return (
              <span
                key={`tw-${idx}`}
                style={{
                  display: splitBy === 'line' ? 'block' : 'inline',
                  opacity: p > 0 ? 1 : 0,
                }}
              >
                {seg.text}
              </span>
            );
          }

          if (preset === 'mask-up') {
            const tyPct = (1 - p) * 112;
            return (
              <span
                key={`mu-${idx}`}
                style={{
                  display: splitBy === 'line' ? 'block' : 'inline-block',
                  overflow: 'hidden',
                  verticalAlign: 'bottom',
                  ...(hasPad
                    ? {
                        padding: padCss,
                        margin: `calc((${padCss}) * -1)`,
                      }
                    : null),
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    opacity: p <= 0.001 ? 0 : 1,
                    transform: `translate3d(0.00px, ${tyPct.toFixed(2)}%, 0)`,
                  }}
                >
                  {seg.text}
                </span>
              </span>
            );
          }

          if (preset === 'blur-fade') {
            const ty = (1 - p) * 10;
            const currentBlur = useBlur ? Math.max(0, blurPx * (1 - clampedP)) : 0;
            return (
              <span
                key={`bf-${idx}`}
                style={{
                  display: splitBy === 'line' ? 'block' : 'inline-block',
                  opacity: clampedP,
                  transform: `translate3d(0.00px, ${ty.toFixed(2)}px, 0)`,
                  filter:
                    currentBlur > 0.05
                      ? `blur(${currentBlur.toFixed(2)}px)`
                      : undefined,
                }}
              >
                {seg.text}
              </span>
            );
          }

          if (preset === 'spring-pop') {
            const sc = 0.65 + 0.35 * p;
            return (
              <span
                key={`sp-${idx}`}
                style={{
                  display: splitBy === 'line' ? 'block' : 'inline-block',
                  opacity: clampedP,
                  transform: `scale(${sc.toFixed(4)}) translate3d(0, 0, 0)`,
                  transformOrigin: 'center bottom',
                }}
              >
                {seg.text}
              </span>
            );
          }

          // 'wave-rise'
          const waveY = (1 - p) * 26;
          const waveTilt = (1 - p) * 3;
          return (
            <span
              key={`wr-${idx}`}
              style={{
                display: splitBy === 'line' ? 'block' : 'inline-block',
                opacity: clampedP,
                transform: `translate3d(0.00px, ${waveY.toFixed(2)}px, 0) rotate(${waveTilt.toFixed(2)}deg)`,
                transformOrigin: 'left bottom',
              }}
            >
              {seg.text}
            </span>
          );
        })}
        {preset === 'typewriter' && showCursor && (
          <span
            style={{
              display: 'inline-block',
              color: theme.colors.accent,
              opacity: cursorBlink ? 1 : 0,
              marginLeft: '0.08em',
            }}
          >
            {cursorChar}
          </span>
        )}
      </span>
    </div>
  );
};
