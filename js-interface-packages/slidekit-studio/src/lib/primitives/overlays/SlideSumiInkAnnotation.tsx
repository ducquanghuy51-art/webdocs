'use client';

import { useMemo, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideSvgPathDraw } from '../../primitives/animation/SlideSvgPathDraw';
import { useSlideTheme } from '../../core/tokens';
import type { SumiInkVariant } from './types';
import { buildSumiInkPath } from './utils';

export interface SlideSumiInkAnnotationProps {
  /** Emphasized inline keyword or short phrase. */
  children: ReactNode;
  /** Organic calligraphy stroke style (`underline` | `circle` | `bracket` | `highlight`). Defaults to `'underline'`. */
  variant?: SumiInkVariant;
  /** Optional custom ink stroke color (defaults to `theme.colors.accent`). */
  color?: string;
  /** Optional 1-based step index at which the brush stroke draws when inside a deck. */
  step?: number;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Sumi-e Organic Ink Emphasis — renders hand-calibrated variable-rhythm calligraphic SVG
 * strokes (`underline`, `circle`, `bracket`, or `highlight` wash) drawn via `SlideSvgPathDraw`
 * directly around inline keywords without visual clutter.
 */
export function SlideSumiInkAnnotation({
  children,
  variant = 'underline',
  color,
  step,
  printMode: printModeProp,
  className = '',
}: SlideSumiInkAnnotationProps) {
  const { currentStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const theme = useSlideTheme();

  const strokeColor = color ?? theme.colors.accent;
  const isRevealed =
    effectivePrintMode || typeof step !== 'number' || !isWithinDeck || currentStep >= step;

  const paths = useMemo(() => buildSumiInkPath(variant, 200, 44), [variant]);

  return (
    <span
      data-testid="sumi-ink-annotation"
      data-primitive="sumi-ink-annotation"
      data-variant={variant}
      className={`relative inline-flex items-center align-baseline ${
        variant === 'circle'
          ? 'px-2.5 py-0.5 mx-0.5'
          : variant === 'bracket'
            ? 'pl-3 pr-1'
            : variant === 'highlight'
              ? 'px-1.5'
              : 'pb-[3px]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 200 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        style={{ opacity: isRevealed ? 1 : 0, transition: 'opacity 180ms ease' }}
      >
        {variant === 'highlight' ? (
          <g opacity={theme.mode === 'dark' ? 0.28 : 0.17}>
            <SlideSvgPathDraw
              d={paths.primary}
              stroke={strokeColor}
              strokeWidth={24}
              strokeLinecap="round"
              showPenTip={false}
              printMode={disableMotion}
              config={{ durationMs: 420 }}
            />
          </g>
        ) : (
          <>
            <SlideSvgPathDraw
              d={paths.primary}
              stroke={strokeColor}
              strokeWidth={variant === 'circle' ? 2.6 : 3}
              strokeLinecap="round"
              showPenTip={false}
              printMode={disableMotion}
              config={{ durationMs: 520 }}
            />
            {paths.secondary && (
              <g opacity={0.55}>
                <SlideSvgPathDraw
                  d={paths.secondary}
                  stroke={strokeColor}
                  strokeWidth={1.3}
                  strokeLinecap="round"
                  showPenTip={false}
                  printMode={disableMotion}
                  config={{ durationMs: 440, delayMs: 120 }}
                />
              </g>
            )}
          </>
        )}
      </svg>

      <span className="relative z-10 font-semibold">{children}</span>
    </span>
  );
}
