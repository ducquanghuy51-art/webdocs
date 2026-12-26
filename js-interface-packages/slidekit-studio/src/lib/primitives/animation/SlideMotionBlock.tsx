'use client';

import { useEffect, useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { AnimationOverlayLayer, OdometerRollContent } from './AnimationOverlays';
import { useAnimationSequence } from '../../core/animation/AnimationSequence';
import { SlideKineticText, type SlideKineticTextMode } from './SlideKineticText';
import { clampAnimationDelayMs, clampAnimationDurationMs } from '../../core/motion/physics';
import {
  buildResolvedAnimationContext,
  getAnimationPreset,
  resolveAnimationTargets,
  resolveEffectiveAnimationPreset,
} from '../../core/animation/resolver';
import { isBuildItemActive } from '../../core/timeline/timeline';
import type { AnimationName, AnimationRuntimeConfig, AnimationTrigger } from '../../core/animation/types';

export interface SlideMotionBlockProps {
  /** Animation preset ID from the Animation Engine v2 registry. Defaults to `'float-in'`. */
  animation?: AnimationName;
  /** Runtime tuning overrides (duration, delay, direction, distance, easing, intensity, Slow-Mo). */
  config?: AnimationRuntimeConfig;
  /** Trigger model (`on-mount`, `on-step`, `with-previous`, `after-previous`, `hover`, `loop`). */
  trigger?: AnimationTrigger;
  /** 1-based step index when `trigger="on-step"` inside `SlideDeck`. */
  order?: number;
  /** Optional stable ID matching a declarative `<AnimationSequence items={[...]} />` entry. */
  sequenceId?: string;
  /** Explicit activation override (e.g. for Gallery preview or manual state control). */
  active?: boolean;
  /** Change this value to replay the animation cleanly from its initial state. */
  replayKey?: number | string;
  /** Forces instant full visibility without motion (e.g. Print/PDF export). */
  printMode?: boolean;
  /** HTML wrapper element. Defaults to `'div'`. */
  as?: 'div' | 'span' | 'section' | 'article';
  className?: string;
  style?: CSSProperties;
  /** Optional extra `data-*` attributes forwarded onto the animated element. */
  dataAttributes?: Record<string, string | number | undefined>;
  children?: ReactNode;
}

const MOTION_ELEMENTS = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  article: motion.article,
} as const;

const KINETIC_TEXT_MODES = new Set<SlideKineticTextMode>([
  'editorial-mask-rise',
  'kinetic-word-blur',
  'typewriter-cursor-cad',
  'cipher-decode-reveal',
]);

/**
 * Universal style-neutral object animation wrapper connected to `StepContext`,
 * `AnimationSequence`, Slow-Mo playback rate, `useReducedMotion()`, `?print=1` Print Mode,
 * and automatic post-settle VRAM filter/overlay release.
 */
export function SlideMotionBlock({
  animation = 'float-in',
  config,
  trigger = 'on-mount',
  order,
  sequenceId,
  active: activeProp,
  replayKey: replayKeyProp,
  printMode: printModeProp,
  as = 'div',
  className = '',
  style,
  dataAttributes,
  children,
}: SlideMotionBlockProps) {
  const autoId = useId();
  const itemId = sequenceId ?? autoId;
  const [hovered, setHovered] = useState(false);
  const [isSettled, setIsSettled] = useState(false);

  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const sequence = useAnimationSequence();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const requestedPreset = getAnimationPreset(animation);
  const baseDurationMs = clampAnimationDurationMs(
    config?.durationMs,
    requestedPreset.defaultDurationMs,
  );
  const baseDelayMs = clampAnimationDelayMs(config?.delayMs);

  const isKineticStringDelegate =
    typeof children === 'string' &&
    KINETIC_TEXT_MODES.has(animation as SlideKineticTextMode) &&
    !effectivePrintMode &&
    !prefersReducedMotion;

  const { isWithinSequence, registerItem } = sequence;

  // Register with enclosing AnimationSequence (no-op when standalone or delegated to SlideKineticText)
  useEffect(() => {
    if (!isWithinSequence || isKineticStringDelegate) return;
    return registerItem({
      id: itemId,
      trigger,
      durationMs: baseDurationMs,
      delayMs: baseDelayMs,
      order,
      staggerMs: config?.staggerMs,
    });
  }, [
    isWithinSequence,
    isKineticStringDelegate,
    registerItem,
    itemId,
    trigger,
    baseDurationMs,
    baseDelayMs,
    order,
    config?.staggerMs,
  ]);

  const scheduled = isWithinSequence ? sequence.getScheduledItem(itemId) : undefined;

  const effectiveStepGroup =
    scheduled?.stepGroup ??
    (trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous'
      ? Math.max(1, Math.floor(order ?? 1))
      : 0);

  const isStepGatedTrigger =
    trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous';

  // Register step requirement with SlideDeck's StepContext when step-gated
  useEffect(() => {
    if (!isWithinDeck || !isStepGatedTrigger || effectiveStepGroup < 1 || isKineticStringDelegate) {
      return;
    }
    return registerStep(effectiveStepGroup);
  }, [isWithinDeck, isStepGatedTrigger, effectiveStepGroup, isKineticStringDelegate, registerStep]);

  const effectivePlaybackRate = config?.playbackRate ?? sequence.playbackRate;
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

  useEffect(() => {
    setIsSettled(false);
  }, [animation, isActive, effectiveReplayKey, effectivePrintMode]);

  const mergedConfig = useMemo<AnimationRuntimeConfig>(() => {
    const resolvedDelayMs = scheduled ? scheduled.startMs : config?.delayMs;
    const resolvedRepeat =
      trigger === 'loop' && config?.repeat === undefined ? 'infinite' : config?.repeat;
    return {
      ...config,
      delayMs: resolvedDelayMs,
      playbackRate: effectivePlaybackRate,
      repeat: resolvedRepeat,
    };
  }, [config, scheduled, trigger, effectivePlaybackRate]);

  const resolution = useMemo(
    () =>
      resolveEffectiveAnimationPreset(animation, {
        reducedMotion: prefersReducedMotion,
        printMode: effectivePrintMode,
      }),
    [animation, prefersReducedMotion, effectivePrintMode],
  );

  const resolvedCtx = useMemo(
    () =>
      buildResolvedAnimationContext(resolution.preset, mergedConfig, {
        overrideDurationMs: resolution.overrideDurationMs,
        overrideDelayMs: resolution.overrideDelayMs,
        printMode: effectivePrintMode,
        reducedMotion: prefersReducedMotion,
      }),
    [resolution, mergedConfig, effectivePrintMode, prefersReducedMotion],
  );

  const targets = useMemo(
    () => resolveAnimationTargets(resolution.preset, resolvedCtx, resolution.forceVisible),
    [resolution.preset, resolvedCtx, resolution.forceVisible],
  );

  // Release CSS filter to 'none' via Motion's native transitionEnd once settled to free VRAM
  const activeTarget = useMemo(() => {
    if (
      !effectivePrintMode &&
      targets.active.filter !== undefined &&
      resolution.preset.phase !== 'exit'
    ) {
      return {
        ...targets.active,
        transitionEnd: {
          ...((targets.active.transitionEnd as Record<string, string | number> | undefined) ?? {}),
          filter: 'none',
        },
      };
    }
    return targets.active;
  }, [effectivePrintMode, targets.active, resolution.preset.phase]);

  // Delegate pure string children on kinetic typography presets straight to <SlideKineticText />
  if (isKineticStringDelegate) {
    return (
      <SlideKineticText
        text={children}
        mode={animation as SlideKineticTextMode}
        as={as === 'span' ? 'span' : 'div'}
        config={config}
        trigger={trigger}
        order={order}
        sequenceId={sequenceId}
        active={activeProp}
        replayKey={effectiveReplayKey}
        printMode={effectivePrintMode}
        className={className}
        style={style}
      />
    );
  }

  const overlayKind =
    !effectivePrintMode && !prefersReducedMotion ? resolution.preset.overlayKind : undefined;
  const needsRelativeLayer =
    overlayKind !== undefined && overlayKind !== 'number-counter-roll';

  const MotionTag = MOTION_ELEMENTS[as];
  const mergedStyle: CSSProperties = {
    ...(needsRelativeLayer ? { position: 'relative' } : {}),
    ...(targets.containerStyle ?? {}),
    ...(style ?? {}),
  };

  const shouldStartFromInactive =
    !effectivePrintMode &&
    (effectiveReplayKey !== undefined ||
      trigger === 'on-mount' ||
      trigger === 'loop' ||
      !isActive);

  const renderedChildren =
    overlayKind === 'number-counter-roll' ? (
      <OdometerRollContent isActive={isActive} ctx={resolvedCtx}>
        {children}
      </OdometerRollContent>
    ) : needsRelativeLayer && overlayKind ? (
      <>
        {children}
        <AnimationOverlayLayer
          kind={overlayKind}
          isActive={isActive}
          isSettled={isSettled}
          ctx={resolvedCtx}
        />
      </>
    ) : (
      children
    );

  const element = (
    <MotionTag
      key={effectiveReplayKey !== undefined ? `${itemId}-${effectiveReplayKey}` : undefined}
      initial={shouldStartFromInactive ? targets.inactive : false}
      animate={isActive ? activeTarget : targets.inactive}
      onAnimationComplete={() => {
        if (isActive && !effectivePrintMode) {
          setIsSettled(true);
        }
      }}
      style={mergedStyle}
      className={className}
      onMouseEnter={trigger === 'hover' ? () => setHovered(true) : undefined}
      onMouseLeave={trigger === 'hover' ? () => setHovered(false) : undefined}
      data-motion-block="true"
      data-animation-id={resolution.requestedPreset.id}
      data-animation-effective-id={resolution.preset.id}
      data-animation-phase={resolution.requestedPreset.phase}
      data-animation-trigger={trigger}
      data-animation-active={isActive ? 'true' : 'false'}
      data-animation-settled={isSettled ? 'true' : 'false'}
      data-animation-order={effectiveStepGroup > 0 ? effectiveStepGroup : undefined}
      {...dataAttributes}
    >
      {renderedChildren}
    </MotionTag>
  );

  if (resolution.preset.perspectivePx && !effectivePrintMode) {
    return (
      <div style={{ perspective: `${resolution.preset.perspectivePx}px` }}>
        {element}
      </div>
    );
  }

  return element;
}
