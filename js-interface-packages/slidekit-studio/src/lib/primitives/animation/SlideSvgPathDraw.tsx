'use client';

import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { useAnimationSequence } from '../../core/animation/AnimationSequence';
import {
  clampAnimationDelayMs,
  clampAnimationDurationMs,
  clampAnimationPlaybackRate,
  resolveEffectiveAnimationDelaySec,
  resolveEffectiveAnimationDurationSec,
} from '../../core/motion/physics';
import { useSlideTheme } from '../../core/tokens';
import { isBuildItemActive } from '../../core/timeline/timeline';
import type { AnimationRuntimeConfig, AnimationTrigger } from '../../core/animation/types';

export interface SlideSvgPathDrawProps {
  /** SVG path geometry string (e.g. `"M 36 146 Q 140 32 248 96"`). */
  d: string;
  /** Stroke color. Defaults to `config?.accentColor` or `'currentColor'`. */
  stroke?: string;
  /** Stroke width in SVG user units. Defaults to `2.5`. */
  strokeWidth?: number;
  /** Stroke line cap. Defaults to `'round'`. */
  strokeLinecap?: 'round' | 'butt' | 'square';
  /** Stroke line join. Defaults to `'round'`. */
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  /** Optional dash pattern (note: `pathLength` still animates cleanly). */
  strokeDasharray?: string;
  /** Optional fill color. Defaults to `'none'`. */
  fill?: string;
  /** Renders a luminous Keynote-style leading pen tip traveling ahead of the stroke. Defaults to `true`. */
  showPenTip?: boolean;
  /** Optional pen tip glow color (defaults to `stroke` or `accentColor`). */
  penTipColor?: string;
  /** Runtime config (durationMs, delayMs, playbackRate, accentColor, repeat). */
  config?: AnimationRuntimeConfig;
  /** Trigger model synchronized with SlideDeck & AnimationSequence. Defaults to `'on-mount'`. */
  trigger?: AnimationTrigger;
  /** 1-based step index when `trigger="on-step"`. */
  order?: number;
  /** Optional stable sequence ID inside `<AnimationSequence />`. */
  sequenceId?: string;
  /** Explicit activation override. */
  active?: boolean;
  /** Change to replay the stroke draw cleanly from `0 -> 1`. */
  replayKey?: number | string;
  /** Forces instant full stroke (`pathLength: 1`) for Print/PDF mode. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Keynote *Line Draw* SVG primitive.
 * Draws any SVG `<path>` smoothly via `pathLength: 0 -> 1` in native SVG user coordinates
 * (invariant across `1280×720` scaling and arbitrary `viewBox` sizes), complete with an
 * optional luminous leading pen-tip highlight.
 */
export function SlideSvgPathDraw({
  d,
  stroke,
  strokeWidth = 2.5,
  strokeLinecap = 'round',
  strokeLinejoin = 'round',
  strokeDasharray,
  fill = 'none',
  showPenTip = true,
  penTipColor,
  config,
  trigger = 'on-mount',
  order,
  sequenceId,
  active: activeProp,
  replayKey: replayKeyProp,
  printMode: printModeProp,
  className,
}: SlideSvgPathDrawProps) {
  const themeAccent = useSlideTheme().colors.accent;
  const autoId = useId();
  const itemId = sequenceId ?? autoId;
  const [hovered, setHovered] = useState(false);

  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const sequence = useAnimationSequence();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const baseDurationMs = clampAnimationDurationMs(config?.durationMs, 820);
  const baseDelayMs = clampAnimationDelayMs(config?.delayMs);

  const { isWithinSequence, registerItem } = sequence;

  useEffect(() => {
    if (!isWithinSequence) return;
    return registerItem({
      id: itemId,
      trigger,
      durationMs: baseDurationMs,
      delayMs: baseDelayMs,
      order,
    });
  }, [
    isWithinSequence,
    registerItem,
    itemId,
    trigger,
    baseDurationMs,
    baseDelayMs,
    order,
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
  const durationSec =
    effectivePrintMode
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

  const resolvedStroke = stroke ?? config?.accentColor ?? themeAccent;
  const resolvedTipColor = penTipColor ?? config?.accentColor ?? resolvedStroke;
  const disableDraw = effectivePrintMode || prefersReducedMotion;

  const shouldStartEmpty =
    !disableDraw &&
    (effectiveReplayKey !== undefined ||
      trigger === 'on-mount' ||
      trigger === 'loop' ||
      !isActive);

  return (
    <g
      key={effectiveReplayKey !== undefined ? `${itemId}-${effectiveReplayKey}` : undefined}
      data-svg-path-draw="true"
      data-svg-path-active={isActive ? 'true' : 'false'}
      onMouseEnter={trigger === 'hover' ? () => setHovered(true) : undefined}
      onMouseLeave={trigger === 'hover' ? () => setHovered(false) : undefined}
      className={className}
    >
      <motion.path
        d={d}
        fill={fill}
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
        strokeDasharray={strokeDasharray}
        initial={
          disableDraw
            ? false
            : shouldStartEmpty
              ? { pathLength: 0, opacity: 0.15 }
              : false
        }
        animate={
          disableDraw
            ? { pathLength: 1, opacity: isActive || effectivePrintMode ? 1 : 0 }
            : isActive
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
        }
        transition={
          disableDraw
            ? { duration: effectivePrintMode ? 0 : 0.16, delay: 0 }
            : {
                duration: isActive ? durationSec : Math.min(durationSec, 0.24),
                delay: isActive ? delaySec : 0,
                ease: [0.16, 1, 0.3, 1],
              }
        }
      />

      {showPenTip && !disableDraw && isActive && !strokeDasharray && (
        <motion.path
          d={d}
          fill="none"
          stroke={resolvedTipColor}
          strokeWidth={strokeWidth + 2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0.06, pathOffset: 0, opacity: 0 }}
          animate={{
            pathLength: 0.06,
            pathOffset: [0, 0.94],
            opacity: [0, 0.92, 0.85, 0],
          }}
          transition={{
            duration: durationSec,
            delay: delaySec,
            times: [0, 0.15, 0.85, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      )}
    </g>
  );
}
