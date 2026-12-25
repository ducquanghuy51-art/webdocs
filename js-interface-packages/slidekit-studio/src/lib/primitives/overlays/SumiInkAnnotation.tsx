'use client';

import { useMemo, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SvgPathDraw } from '../../primitives/animation/SvgPathDraw';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { SumiInkVariant } from './types';
import { buildSumiInkPath } from './utils';

export interface SumiInkAnnotationProps {
  /** Emphasized inline keyword or short phrase. */
  children: ReactNode;
  /** Organic calligraphy stroke style (`underline` | `circle` | `bracket` | `highlight`). Defaults to `'underline'`. */
  variant?: SumiInkVariant;
  /** Optional custom ink stroke color (defaults to `tokens.accent`). */
  color?: string;
  /** Optional 1-based step index at which the brush stroke draws when inside a deck. */
  step?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Sumi-e Organic Ink Emphasis — renders hand-calibrated variable-rhythm calligraphic SVG
 * strokes (`underline`, `circle`, `bracket`, or `highlight` wash) drawn via `SvgPathDraw`
 * directly around inline keywords without visual clutter.
 */
export function SumiInkAnnotation({
  children,
  variant = 'underline',
  color,
  step,
  surface = 'editorial',
  printMode: printModeProp,
  className = '',
}: SumiInkAnnotationProps) {
  const { currentStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const strokeColor = color ?? tokens.accent;
  const isRevealed =
    effectivePrintMode || typeof step !== 'number' || !isWithinDeck || currentStep >= step;

  const paths = useMemo(() => buildSumiInkPath(variant, 200, 44), [variant]);

  return (
    <span
      data-testid="sumi-ink-annotation"
      data-primitive="sumi-ink-annotation"
      data-variant={variant}
      data-surface={tokens.surface}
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
          <g opacity={tokens.isDark ? 0.28 : 0.17}>
            <SvgPathDraw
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
            <SvgPathDraw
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
                <SvgPathDraw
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
