'use client';

import { useEffect, useId, useMemo, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { useAnimationSequence } from '../../core/animation/AnimationSequence';
import {
  clampAnimationDelayMs,
  clampAnimationDurationMs,
  clampAnimationIntensity,
  clampAnimationPlaybackRate,
  clampAnimationStaggerMs,
  resolveEffectiveAnimationDelaySec,
  resolveEffectiveAnimationDurationSec,
  resolveEffectiveAnimationStaggerSec,
} from '../../core/motion/physics';
import { useSlideTheme } from '../../core/tokens';
import {
  computeCipherFrame,
  segmentGraphemes,
  segmentLines,
  segmentWords,
} from '../../core/text/textUtils';
import { isBuildItemActive } from '../../core/timeline/timeline';
import type { AnimationRuntimeConfig, AnimationTrigger } from '../../core/animation/types';

export type SlideKineticTextMode =
  | 'editorial-mask-rise'
  | 'kinetic-word-blur'
  | 'typewriter-cursor-cad'
  | 'cipher-decode-reveal';

export interface SlideKineticTextProps {
  /** Text content (Vietnamese diacritics & Unicode graphemes preserved atomically). */
  text: string;
  /** Kinetic typography choreography mode. Defaults to `'editorial-mask-rise'`. */
  mode?: SlideKineticTextMode;
  /** Semantic HTML tag for the accessible text wrapper. Defaults to `'span'`. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  /** Runtime tuning overrides (durationMs, delayMs, staggerMs, intensity, accentColor, playbackRate). */
  config?: AnimationRuntimeConfig;
  /** Trigger model synchronized with SlideDeck & AnimationSequence. Defaults to `'on-mount'`. */
  trigger?: AnimationTrigger;
  /** 1-based step index when `trigger="on-step"`. */
  order?: number;
  /** Optional stable ID inside `<AnimationSequence />`. */
  sequenceId?: string;
  /** Explicit activation override. */
  active?: boolean;
  /** Change to replay the kinetic text reveal cleanly. */
  replayKey?: number | string;
  /** Forces instant plain text rendering at `opacity: 1` for Print/PDF mode. */
  printMode?: boolean;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_DURATIONS: Record<SlideKineticTextMode, number> = {
  'editorial-mask-rise': 640,
  'kinetic-word-blur': 620,
  'typewriter-cursor-cad': 780,
  'cipher-decode-reveal': 840,
};

const DEFAULT_STAGGER: Record<SlideKineticTextMode, number> = {
  'editorial-mask-rise': 70,
  'kinetic-word-blur': 55,
  'typewriter-cursor-cad': 0,
  'cipher-decode-reveal': 0,
};

/**
 * Semantic, Vietnamese-safe Kinetic Typography primitive supporting:
 * - `editorial-mask-rise`: Swiss masked line rise with descender & diacritic padding safety
 * - `kinetic-word-blur`: Apple Keynote word-by-word optical blur with automatic post-settle filter release
 * - `typewriter-cursor-cad`: Grapheme-safe terminal typing with auto-hiding CAD block cursor
 * - `cipher-decode-reveal`: Deterministic left-to-right technical glyph scramble & lock
 */
export function SlideKineticText({
  text,
  mode = 'editorial-mask-rise',
  as: Tag = 'span',
  config,
  trigger = 'on-mount',
  order,
  sequenceId,
  active: activeProp,
  replayKey: replayKeyProp,
  printMode: printModeProp,
  className = '',
  style,
}: SlideKineticTextProps) {
  const themeAccent = useSlideTheme().colors.accent;
  const autoId = useId();
  const itemId = sequenceId ?? autoId;
  const [hovered, setHovered] = useState(false);
  const [blurSettled, setBlurSettled] = useState(false);

  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const sequence = useAnimationSequence();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const baseDurationMs = clampAnimationDurationMs(
    config?.durationMs,
    DEFAULT_DURATIONS[mode],
  );
  const baseDelayMs = clampAnimationDelayMs(config?.delayMs);
  const baseStaggerMs = clampAnimationStaggerMs(
    config?.staggerMs ?? DEFAULT_STAGGER[mode],
  );

  const lines = useMemo(() => segmentLines(text), [text]);
  const words = useMemo(() => segmentWords(text), [text]);
  const graphemes = useMemo(() => segmentGraphemes(text), [text]);

  const staggerCount =
    mode === 'editorial-mask-rise'
      ? lines.length
      : mode === 'kinetic-word-blur'
        ? words.filter((w) => w.trim().length > 0).length
        : 1;

  const { isWithinSequence, registerItem } = sequence;

  useEffect(() => {
    if (!isWithinSequence) return;
    return registerItem({
      id: itemId,
      trigger,
      durationMs: baseDurationMs,
      delayMs: baseDelayMs,
      order,
      staggerCount,
      staggerMs: baseStaggerMs,
    });
  }, [
    isWithinSequence,
    registerItem,
    itemId,
    trigger,
    baseDurationMs,
    baseDelayMs,
    order,
    staggerCount,
    baseStaggerMs,
  ]);

  const scheduled = sequence.isWithinSequence ? sequence.getScheduledItem(itemId) : undefined;
  const effectiveStepGroup =
    scheduled?.stepGroup ??
    (trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous'
      ? Math.max(1, Math.floor(order ?? 1))
      : 0);

  const isStepGated =
    trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous';

  useEffect(() => {
    if (!isWithinDeck || !isStepGated || effectiveStepGroup < 1) return;
    return registerStep(effectiveStepGroup);
  }, [isWithinDeck, isStepGated, effectiveStepGroup, registerStep]);

  const effectivePlaybackRate = clampAnimationPlaybackRate(
    config?.playbackRate ?? sequence.playbackRate,
  );
  const effectiveReplayKey = replayKeyProp ?? sequence.replayKey;
  const effectiveStep = sequence.activeStepOverride ?? currentStep;
  const effectiveWithinDeck =
    sequence.activeStepOverride !== undefined ? true : isWithinDeck;

  const isActive =
    activeProp !== undefined
      ? effectivePrintMode || activeProp
      : isBuildItemActive(
          { trigger, stepGroup: effectiveStepGroup },
          {
            currentStep: effectiveStep,
            isWithinDeck: effectiveWithinDeck,
            printMode: effectivePrintMode,
            hovered,
          },
        );

  const effectiveDelayMs = scheduled ? scheduled.startMs : baseDelayMs;
  const durationSec = effectivePrintMode
    ? 0
    : prefersReducedMotion
      ? 0.16
      : resolveEffectiveAnimationDurationSec(baseDurationMs, {
          ...config,
          durationMs: baseDurationMs,
          playbackRate: effectivePlaybackRate,
        });
  const delaySec =
    effectivePrintMode || prefersReducedMotion
      ? 0
      : resolveEffectiveAnimationDelaySec(effectiveDelayMs, effectivePlaybackRate);
  const staggerSec =
    effectivePrintMode || prefersReducedMotion
      ? 0
      : resolveEffectiveAnimationStaggerSec(baseStaggerMs, effectivePlaybackRate);

  const intensity = clampAnimationIntensity(config?.intensity);
  const accentColor = config?.accentColor?.trim() || themeAccent;

  // Reset post-settle filter release flag whenever animation replays or deactivates
  useEffect(() => {
    setBlurSettled(false);
  }, [isActive, mode, effectiveReplayKey, text]);

  // Frame-driven state for `typewriter-cursor-cad` and `cipher-decode-reveal`
  const [streamText, setStreamText] = useState<string>(text);
  const [isTypingActive, setIsTypingActive] = useState<boolean>(false);

  useEffect(() => {
    if (mode !== 'typewriter-cursor-cad' && mode !== 'cipher-decode-reveal') {
      return;
    }

    if (effectivePrintMode || prefersReducedMotion || durationSec <= 0) {
      setStreamText(text);
      setIsTypingActive(false);
      return;
    }

    if (!isActive) {
      setStreamText('');
      setIsTypingActive(false);
      return;
    }

    let rafId = 0;
    let startTimestamp: number | null = null;
    let frameTick = 0;
    const totalMs = Math.max(120, durationSec * 1000);
    const waitMs = Math.max(0, delaySec * 1000);

    setIsTypingActive(true);
    setStreamText(
      mode === 'cipher-decode-reveal' ? computeCipherFrame(graphemes, 0, 0) : '',
    );

    const tick = (now: number) => {
      if (startTimestamp === null) {
        startTimestamp = now;
      }
      const elapsed = now - startTimestamp;
      if (elapsed < waitMs) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (elapsed - waitMs) / totalMs);
      frameTick += 1;

      if (mode === 'typewriter-cursor-cad') {
        const count = Math.round(progress * graphemes.length);
        setStreamText(graphemes.slice(0, count).join(''));
      } else {
        setStreamText(computeCipherFrame(graphemes, progress, frameTick));
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setStreamText(text);
        setIsTypingActive(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    mode,
    text,
    graphemes,
    isActive,
    effectivePrintMode,
    prefersReducedMotion,
    durationSec,
    delaySec,
    effectiveReplayKey,
  ]);

  // Print Mode: instant plain text at opacity 1 with zero wrapper overhead
  if (effectivePrintMode) {
    return (
      <Tag
        className={className}
        style={style}
        data-kinetic-text={mode}
        data-kinetic-active="true"
      >
        {text}
      </Tag>
    );
  }

  // Reduced Motion: simple 160ms opacity dissolve without blur, scramble, or displacement
  if (prefersReducedMotion) {
    return (
      <Tag
        aria-label={text}
        className={className}
        style={style}
        data-kinetic-text={mode}
        data-kinetic-active={isActive ? 'true' : 'false'}
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {text}
        </motion.span>
      </Tag>
    );
  }

  const hoverProps =
    trigger === 'hover'
      ? {
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
        }
      : {};

  // Mode 1: Swiss Masked Line Rise (descender & Vietnamese tone-mark safe)
  if (mode === 'editorial-mask-rise') {
    return (
      <Tag
        aria-label={text}
        className={className}
        style={style}
        data-kinetic-text={mode}
        data-kinetic-active={isActive ? 'true' : 'false'}
        {...hoverProps}
      >
        <span
          key={effectiveReplayKey !== undefined ? `${itemId}-${effectiveReplayKey}` : undefined}
          aria-hidden="true"
          className="inline"
        >
          {lines.map((line, lineIdx) => (
            <span key={lineIdx} className={lines.length > 1 ? 'block' : 'inline-block'}>
              <span className="inline-block overflow-hidden align-bottom py-[0.22em] -my-[0.22em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: '115%', opacity: 0.01 }}
                  animate={
                    isActive
                      ? { y: '0%', opacity: 1 }
                      : { y: '115%', opacity: 0.01 }
                  }
                  transition={{
                    duration: isActive ? durationSec : Math.min(durationSec, 0.22),
                    delay: isActive ? delaySec + lineIdx * staggerSec : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  // Mode 2: Apple Keynote Word Blur (releases CSS filter to 'none' on settle)
  if (mode === 'kinetic-word-blur') {
    const blurPx = Math.round(10 * intensity);
    const liftY = Math.round(10 * intensity);
    const lastWordIndex = words.reduce(
      (last, token, idx) => (token.trim().length > 0 ? idx : last),
      0,
    );
    let visibleWordCounter = 0;

    return (
      <Tag
        aria-label={text}
        className={className}
        style={style}
        data-kinetic-text={mode}
        data-kinetic-active={isActive ? 'true' : 'false'}
        data-kinetic-filter-settled={blurSettled ? 'true' : 'false'}
        {...hoverProps}
      >
        <span
          key={effectiveReplayKey !== undefined ? `${itemId}-${effectiveReplayKey}` : undefined}
          aria-hidden="true"
        >
          {words.map((token, idx) => {
            if (/^\s+$/.test(token)) {
              return <span key={idx}>{token}</span>;
            }
            const wordOrder = visibleWordCounter++;
            const isLastWord = idx === lastWordIndex;
            return (
              <motion.span
                key={idx}
                className="inline-block"
                initial={{
                  opacity: 0,
                  y: liftY,
                  filter: `blur(${blurPx}px)`,
                }}
                animate={
                  isActive
                    ? {
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        transitionEnd: { filter: 'none' },
                      }
                    : {
                        opacity: 0,
                        y: liftY,
                        filter: `blur(${blurPx}px)`,
                      }
                }
                transition={{
                  duration: isActive ? durationSec : Math.min(durationSec, 0.2),
                  delay: isActive ? delaySec + wordOrder * staggerSec : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() => {
                  if (isActive && isLastWord) {
                    setBlurSettled(true);
                  }
                }}
              >
                {token}
              </motion.span>
            );
          })}
        </span>
      </Tag>
    );
  }

  // Mode 3 & 4: Typewriter Cursor CAD & Cipher Decode Reveal
  return (
    <Tag
      aria-label={text}
      className={className}
      style={style}
      data-kinetic-text={mode}
      data-kinetic-active={isActive ? 'true' : 'false'}
      {...hoverProps}
    >
      <span aria-hidden="true" className="inline">
        {isActive ? streamText : ''}
        {mode === 'typewriter-cursor-cad' && isTypingActive && (
          <motion.span
            aria-hidden="true"
            data-cad-cursor="true"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 0.72, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
            className="inline-block align-baseline ml-0.5 w-[0.52em] h-[0.95em] translate-y-[0.08em]"
            style={{ backgroundColor: accentColor }}
          />
        )}
      </span>
    </Tag>
  );
}
