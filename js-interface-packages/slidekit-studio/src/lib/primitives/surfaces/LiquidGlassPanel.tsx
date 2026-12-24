'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';

export interface LiquidGlassPanelProps {
  /** Primary glass panel content. */
  children: ReactNode;
  /** Optional quiet header title inside the glass slab. */
  title?: string;
  /** Optional subtle right-aligned header meta (e.g. `"VisionOS · 120Hz"`). */
  meta?: string;
  /** Enables a restrained specular shimmer sweep on mount. Defaults to `true`. */
  shimmer?: boolean;
  /** Optical depth preset (`subtle` | `elevated`). Defaults to `'elevated'`. */
  depth?: 'subtle' | 'elevated';
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'kinetic'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple VisionOS & Liquid Glass-inspired optical glass panel with a calibrated translucent fill,
 * 1px top specular highlight gradient, inner luminance rim, and optional restrained light shimmer.
 */
export function LiquidGlassPanel({
  children,
  title,
  meta,
  shimmer = true,
  depth = 'elevated',
  surface = 'kinetic',
  morphId,
  printMode: printModeProp,
  className = '',
}: LiquidGlassPanelProps) {
  const { printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'kinetic');

  const glassBg = tokens.isDark
    ? depth === 'elevated'
      ? 'linear-gradient(155deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(56, 189, 248, 0.06) 100%)'
      : 'linear-gradient(155deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%)'
    : depth === 'elevated'
      ? 'linear-gradient(155deg, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0.68) 100%)'
      : 'linear-gradient(155deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.56) 100%)';

  const topSpecular = tokens.isDark
    ? 'linear-gradient(90deg, transparent 4%, rgba(255, 255, 255, 0.42) 32%, rgba(125, 211, 252, 0.52) 56%, transparent 96%)'
    : `linear-gradient(90deg, transparent 4%, ${tokens.accent}66 45%, transparent 96%)`;

  const innerShadow = tokens.isDark
    ? 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 18px 40px -24px rgba(0, 0, 0, 0.72)'
    : 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 12px 28px -20px rgba(15, 23, 42, 0.18)';

  const panel = (
    <div
      data-testid="liquid-glass-panel"
      data-primitive="liquid-glass-panel"
      data-surface={tokens.surface}
      style={{
        background: glassBg,
        borderColor: tokens.isDark ? 'rgba(255, 255, 255, 0.15)' : tokens.borderStrong,
        color: tokens.inkPrimary,
        borderRadius: `${Math.max(10, tokens.radiusPx)}px`,
        boxShadow: innerShadow,
        backdropFilter: effectivePrintMode ? 'none' : 'blur(14px) saturate(140%)',
        WebkitBackdropFilter: effectivePrintMode ? 'none' : 'blur(14px) saturate(140%)',
        fontFamily: tokens.fontBody,
      }}
      className={`relative w-full border overflow-hidden flex flex-col ${className}`}
    >
      {/* Top 1px specular optical rim */}
      <span
        aria-hidden="true"
        style={{ background: topSpecular }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
      />

      {/* Restrained diagonal shimmer sweep */}
      {shimmer && !disableMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '160%', opacity: [0, 0.35, 0] }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{
            background: tokens.isDark
              ? 'linear-gradient(108deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)'
              : 'linear-gradient(108deg, transparent 35%, rgba(255,255,255,0.65) 50%, transparent 65%)',
          }}
          className="pointer-events-none absolute inset-y-0 w-1/2"
        />
      )}

      {(title || meta) && (
        <div
          style={{
            borderColor: tokens.isDark ? 'rgba(255, 255, 255, 0.09)' : tokens.border,
          }}
          className="relative z-10 px-4 py-2.5 border-b flex items-baseline justify-between gap-3 shrink-0"
        >
          {title && (
            <span
              style={{ color: tokens.inkPrimary }}
              className="text-[13px] font-semibold tracking-[-0.01em] truncate"
            >
              {title}
            </span>
          )}
          {meta && (
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[10.5px] tabular-nums shrink-0"
            >
              {meta}
            </span>
          )}
        </div>
      )}

      <div className="relative z-10 flex-1 min-h-0 p-4">{children}</div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {panel}
      </SlideMorphElement>
    );
  }

  return panel;
}
