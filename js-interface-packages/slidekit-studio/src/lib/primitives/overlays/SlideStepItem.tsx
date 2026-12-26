'use client';

import { useEffect, useMemo, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMotionBlock } from '../../primitives/animation/SlideMotionBlock';
import type {
  AnimationName,
  AnimationRuntimeConfig,
  AnimationTrigger,
} from '../../core/animation/types';

export type SlideStepItemMode = 'fade-up' | 'fade' | 'highlight' | 'reveal';

export interface SlideStepItemProps {
  /** 1-based step index controlling when this item activates inside SlideDeck. */
  order: number;
  /** Legacy visual reveal mode (100% backward-compatible). Defaults to `'fade-up'`. */
  mode?: SlideStepItemMode;
  /** Optional Animation Engine v2 preset ID. When set, upgrades this SlideStepItem to `<SlideMotionBlock />`. */
  animation?: AnimationName;
  /** Optional Animation Engine v2 runtime configuration (duration, delay, direction, easing, intensity). */
  animationConfig?: AnimationRuntimeConfig;
  /** Optional trigger override when using `animation`. Defaults to `'on-step'`. */
  trigger?: AnimationTrigger;
  /** Optional stable ID when coordinating inside `<AnimationSequence />`. */
  sequenceId?: string;
  /** Opacity used before activation in `'highlight'` mode. Defaults to `0.24`. */
  inactiveOpacity?: number;
  /** Vertical offset in px for `'fade-up'` mode (or fallback `distancePx` for `animation`). Defaults to `14`. */
  distance?: number;
  /** Forces full visibility without animation (e.g. print/PDF export). */
  printMode?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Style-neutral step fragment primitive connected to `StepContext`.
 * Supports both legacy `mode` presets (`fade-up`, `fade`, `highlight`, `reveal`)
 * and full Animation Engine v2 presets via `animation` + `animationConfig`.
 */
export function SlideStepItem({
  order,
  mode = 'fade-up',
  animation,
  animationConfig,
  trigger = 'on-step',
  sequenceId,
  inactiveOpacity = 0.24,
  distance = 14,
  printMode: printModeProp,
  children,
  className = '',
  style,
}: SlideStepItemProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = useReducedMotion();

  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);

  // Only register directly in legacy mode; SlideMotionBlock handles registration when `animation` is set.
  useEffect(() => {
    if (!isWithinDeck || animation) return;
    return registerStep(order);
  }, [isWithinDeck, order, registerStep, animation]);

  const isActive = effectivePrintMode || !isWithinDeck || currentStep >= order;
  const isCurrent = isWithinDeck && !effectivePrintMode && currentStep === order;

  const mergedAnimationConfig = useMemo<AnimationRuntimeConfig | undefined>(() => {
    if (!animation) return undefined;
    if (animationConfig?.distancePx !== undefined) return animationConfig;
    return {
      ...animationConfig,
      distancePx: distance,
    };
  }, [animation, animationConfig, distance]);

  if (animation) {
    return (
      <SlideMotionBlock
        animation={animation}
        config={mergedAnimationConfig}
        trigger={trigger}
        order={order}
        sequenceId={sequenceId}
        printMode={effectivePrintMode}
        className={className}
        style={style}
        dataAttributes={{
          'data-primitive': 'step-item',
          'data-step-item-order': order,
          'data-step-item-active': isActive ? 'true' : 'false',
          'data-step-item-current': isCurrent ? 'true' : 'false',
        }}
      >
        {children}
      </SlideMotionBlock>
    );
  }

  const disableMotion = Boolean(prefersReducedMotion || effectivePrintMode);

  const hiddenState =
    mode === 'highlight'
      ? { opacity: inactiveOpacity, y: 0, scale: 1 }
      : mode === 'fade'
        ? { opacity: 0, y: 0, scale: 1 }
        : mode === 'reveal'
          ? { opacity: 0, y: 0, scale: disableMotion ? 1 : 0.97 }
          : { opacity: 0, y: disableMotion ? 0 : distance, scale: 1 };

  return (
    <motion.div
      initial={false}
      animate={isActive ? { opacity: 1, y: 0, scale: 1 } : hiddenState}
      transition={{
        duration: disableMotion ? 0 : 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-primitive="step-item"
      data-step-item-order={order}
      data-step-item-active={isActive ? 'true' : 'false'}
      data-step-item-current={isCurrent ? 'true' : 'false'}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}
