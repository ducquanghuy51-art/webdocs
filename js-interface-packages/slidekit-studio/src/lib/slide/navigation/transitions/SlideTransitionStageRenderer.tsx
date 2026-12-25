'use client';

import { useEffect, useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { SlideMorphProvider } from '../../../core/motion/SlideMorphElement';
import {
  buildDynamicStageVariants,
  buildResolvedTransitionContext,
  resolveEffectiveTransitionPreset,
} from '../../../core/transitions/resolver';
import { SlideSplitPanelTransition } from './SlideSplitPanelTransition';
import type {
  ResolvedTransitionContext,
  TransitionName,
  TransitionRuntimeConfig,
  TransitionShadingSpec,
} from '../../../core/transitions/types';

export interface SlideTransitionStageRendererProps {
  /** Unique key identifying the currently active slide (or replay tick). */
  slideKey: string | number;
  /** Navigation direction: `+1` for forward, `-1` for backward. */
  navDirection: 1 | -1;
  /** Selected transition preset ID. */
  transition?: TransitionName;
  /** Optional runtime customization (duration, direction, easing, intensity, playbackRate). */
  transitionConfig?: TransitionRuntimeConfig;
  /** Disables all transition wrappers immediately for print/PDF export. */
  printMode?: boolean;
  /** Optional extra class names on the stage transition viewport. */
  className?: string;
  children: ReactNode;
}

function buildShadingVariants(shading: TransitionShadingSpec): Variants {
  return {
    enter: (ctx: ResolvedTransitionContext) => ({
      opacity: shading.enterFrom,
      transition: ctx.motionTransition,
    }),
    center: (ctx: ResolvedTransitionContext) => ({
      opacity: 0,
      transition: ctx.motionTransition,
    }),
    exit: (ctx: ResolvedTransitionContext) => ({
      opacity: shading.exitTo,
      transition: ctx.motionTransition,
    }),
  };
}

/**
 * Dual-layer transition stage supporting concurrent overlap (`mode="sync"`),
 * 3D perspective transforms with dynamic lighting/shading, split-panel transitions
 * (`3D Doorway`, `Architectural Blinds`, `Page Curl`, `Theatrical Curtains`),
 * shared-element `Magic Move / Morph` via `<LayoutGroup>`, slow-motion inspection,
 * and automatic Reduced Motion / Print fallbacks.
 */
export function SlideTransitionStageRenderer({
  slideKey,
  navDirection,
  transition = 'directional-slide',
  transitionConfig,
  printMode = false,
  className = '',
  children,
}: SlideTransitionStageRendererProps) {
  const prefersReducedMotion = useReducedMotion();
  const morphNamespace = useId();

  const { preset, fallbackApplied, overrideDurationMs } = useMemo(
    () =>
      resolveEffectiveTransitionPreset(transition, {
        reducedMotion: Boolean(prefersReducedMotion),
        printMode,
      }),
    [transition, prefersReducedMotion, printMode],
  );

  const ctx = useMemo(
    () => buildResolvedTransitionContext(preset, navDirection, transitionConfig, overrideDurationMs),
    [preset, navDirection, transitionConfig, overrideDurationMs],
  );

  const [history, setHistory] = useState<{
    currentKey: string | number;
    currentNode: ReactNode;
    currentMode: string;
    previousNode: ReactNode | null;
    underlayNode: ReactNode | null;
    underlayRunId: number;
  }>(() => ({
    currentKey: slideKey,
    currentNode: children,
    currentMode: preset.renderMode,
    previousNode: null,
    underlayNode: null,
    underlayRunId: 0,
  }));

  const effectivePreviousNode =
    slideKey !== history.currentKey ? history.currentNode : history.previousNode;
  const cameFromNonPresence =
    history.currentMode === 'split-panels' ||
    history.currentMode === 'magic-move' ||
    history.currentMode === 'none';
  const modeJustSwitchedToPresence =
    slideKey !== history.currentKey &&
    cameFromNonPresence &&
    preset.renderMode !== 'split-panels' &&
    preset.renderMode !== 'magic-move' &&
    preset.id !== 'none';

  const activeUnderlayNode = modeJustSwitchedToPresence
    ? history.currentNode
    : history.underlayNode;

  if (slideKey !== history.currentKey) {
    setHistory({
      currentKey: slideKey,
      currentNode: children,
      currentMode: preset.id === 'none' ? 'none' : preset.renderMode,
      previousNode: history.currentNode,
      underlayNode: modeJustSwitchedToPresence ? history.currentNode : null,
      underlayRunId: modeJustSwitchedToPresence
        ? history.underlayRunId + 1
        : history.underlayRunId,
    });
  }

  useEffect(() => {
    setHistory((prev) => {
      if (prev.currentKey !== slideKey || prev.currentNode === children) return prev;
      return { ...prev, currentNode: children };
    });
  }, [slideKey, children]);

  // Clear one-shot mode-switch underlay after the incoming transition finishes
  const underlayRunId = history.underlayRunId;
  const hasUnderlay = history.underlayNode !== null;
  useEffect(() => {
    if (!hasUnderlay) return;
    const timer = window.setTimeout(() => {
      setHistory((prev) => {
        if (prev.underlayRunId !== underlayRunId) return prev;
        return { ...prev, underlayNode: null };
      });
    }, Math.ceil(ctx.durationSec * 1000) + 120);
    return () => window.clearTimeout(timer);
  }, [hasUnderlay, underlayRunId, ctx.durationSec]);

  const dynamicVariants = useMemo(() => buildDynamicStageVariants(preset), [preset]);
  const shadingVariants = useMemo(
    () => (preset.shading ? buildShadingVariants(preset.shading) : null),
    [preset.shading],
  );

  if (printMode || preset.id === 'none') {
    return (
      <SlideMorphProvider enabled={false} namespace={morphNamespace}>
        <div
          key={String(slideKey)}
          data-transition-id="none"
          data-transition-mode={printMode ? 'print' : 'wait'}
          data-axis-direction={ctx.axisDirection}
          data-playback-rate={ctx.playbackRate}
          data-reduced-motion-fallback={fallbackApplied ? 'true' : 'false'}
          className={`relative w-full h-full overflow-hidden ${className}`}
        >
          {children}
        </div>
      </SlideMorphProvider>
    );
  }

  if (preset.renderMode === 'magic-move') {
    const bgFadeDuration = Math.max(0.18, Number((ctx.durationSec * 0.55).toFixed(4)));
    return (
      <SlideMorphProvider enabled={true} namespace={morphNamespace} transition={ctx.motionTransition}>
        <div
          data-transition-id={preset.id}
          data-transition-mode="magic-move"
          data-axis-direction={ctx.axisDirection}
          data-playback-rate={ctx.playbackRate}
          data-reduced-motion-fallback={fallbackApplied ? 'true' : 'false'}
          className={`relative w-full h-full overflow-hidden ${className}`}
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={String(slideKey)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: bgFadeDuration, ease: [0.22, 1, 0.36, 1] }}
              data-transition-layer={String(slideKey)}
              className="absolute inset-0 w-full h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </SlideMorphProvider>
    );
  }

  if (preset.renderMode === 'split-panels') {
    return (
      <SlideMorphProvider enabled={false} namespace={morphNamespace}>
        <SlideSplitPanelTransition
          slideKey={slideKey}
          preset={preset}
          ctx={ctx}
          previousSlideNode={effectivePreviousNode}
          className={className}
        >
          {children}
        </SlideSplitPanelTransition>
      </SlideMorphProvider>
    );
  }

  const isConcurrent = preset.renderMode !== 'wait';
  const is3D = preset.renderMode === 'concurrent-3d';
  const stageBackdrop = preset.resolveStageBackdrop?.(ctx);
  const customLayerStyle = preset.resolveLayerStyle?.(ctx);

  const containerStyle: CSSProperties | undefined =
    preset.perspectivePx || is3D || stageBackdrop
      ? {
          perspective: preset.perspectivePx ? `${preset.perspectivePx}px` : undefined,
          transformStyle: is3D ? 'preserve-3d' : undefined,
          backgroundColor: stageBackdrop ?? (is3D ? '#07090F' : undefined),
        }
      : undefined;

  const layerStyle: CSSProperties | undefined =
    is3D || customLayerStyle
      ? {
          ...(is3D
            ? {
                backfaceVisibility: 'hidden',
                transformStyle: 'preserve-3d',
              }
            : undefined),
          ...customLayerStyle,
        }
      : undefined;

  return (
    <SlideMorphProvider enabled={false} namespace={morphNamespace}>
      <div
        data-transition-id={preset.id}
        data-transition-mode={preset.renderMode}
        data-axis-direction={ctx.axisDirection}
        data-playback-rate={ctx.playbackRate}
        data-reduced-motion-fallback={fallbackApplied ? 'true' : 'false'}
        style={containerStyle}
        className={`relative w-full h-full overflow-hidden ${className}`}
      >
        {activeUnderlayNode && isConcurrent && (
          <div
            aria-hidden="true"
            data-transition-layer={`underlay-${underlayRunId}`}
            className="pointer-events-none select-none absolute inset-0 w-full h-full z-0"
          >
            {activeUnderlayNode}
          </div>
        )}
        <AnimatePresence
          mode={isConcurrent ? 'sync' : 'wait'}
          custom={ctx}
          initial={Boolean(activeUnderlayNode)}
        >
          <motion.div
            key={String(slideKey)}
            custom={ctx}
            variants={dynamicVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={layerStyle}
            data-transition-layer={String(slideKey)}
            className={isConcurrent ? 'absolute inset-0 w-full h-full' : 'w-full h-full'}
          >
            {children}
            {shadingVariants && preset.shading && (
              <motion.div
                aria-hidden="true"
                custom={ctx}
                variants={shadingVariants}
                style={{ backgroundColor: preset.shading.tint ?? '#05070B' }}
                className="pointer-events-none absolute inset-0 z-30"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideMorphProvider>
  );
}

