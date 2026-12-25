'use client';

import { useEffect, useId, useMemo, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { SpotlightRegion } from './types';
import { resolveSpotlightCallout } from './utils';

export interface FocusSpotlightLensProps {
  /** Underlying diagram, code, formula, or visual frame illuminated by the spotlight lens. */
  children: ReactNode;
  /** Sequence of normalized percentage regions (`0..100`) traversed by `StepContext` or interactive selector. */
  regions: SpotlightRegion[];
  /** Optional header title. */
  title?: string;
  /** Connects active spotlight region to `StepContext`. Defaults to `true`. */
  stepSync?: boolean;
  /** Explicit 1-based active region override. */
  activeStep?: number;
  /** Scrim dim darkness in `[0.35, 0.82]`. Defaults to `0.62`. */
  dimOpacity?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'kinetic'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render with clear border highlights for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Keynote Focus + 3Blue1Brown Dynamic Spotlight Lens — smoothly springs an illuminated
 * SVG mask aperture across `(x, y, width, height)` regions while anchoring a crisp explanation
 * card outside the focused region.
 */
export function FocusSpotlightLens({
  children,
  regions,
  title,
  stepSync = true,
  activeStep: activeStepProp,
  dimOpacity = 0.62,
  surface = 'kinetic',
  morphId,
  printMode: printModeProp,
  className = '',
}: FocusSpotlightLensProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'kinetic');
  const maskId = useId();

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    regions.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, regions, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 1;

  const activeIdx = Math.max(0, Math.min(regions.length - 1, effectiveStep - 1));
  const activeRegion = regions[activeIdx] ?? null;

  const callout = useMemo(
    () => (activeRegion ? resolveSpotlightCallout(activeRegion) : null),
    [activeRegion],
  );

  const clampedDim = Math.max(0.35, Math.min(0.82, dimOpacity));

  const lens = (
    <div
      data-testid="focus-spotlight-lens"
      data-primitive="focus-spotlight-lens"
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border overflow-hidden flex flex-col ${className}`}
    >
      {title && (
        <div
          style={{ borderColor: tokens.border }}
          className="px-4 py-2 border-b flex items-baseline justify-between gap-3 shrink-0"
        >
          <span
            style={{ color: tokens.inkPrimary }}
            className="text-[12.5px] font-semibold tracking-[-0.01em] truncate"
          >
            {title}
          </span>
          {activeRegion && (
            <span
              style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
              className="text-[10.5px] tabular-nums shrink-0"
            >
              {effectivePrintMode
                ? `${regions.length} vùng tiêu điểm`
                : `Tiêu điểm ${activeIdx + 1}/${regions.length} · ${activeRegion.label}`}
            </span>
          )}
        </div>
      )}

      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        {/* Underlying visual content */}
        <div className="w-full h-full">{children}</div>

        {/* Dynamic SVG Spotlight Mask Overlay */}
        {!effectivePrintMode && activeRegion && callout && (
          <>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <defs>
                <mask id={maskId}>
                  <rect x="0" y="0" width="100" height="100" fill="white" />
                  <motion.rect
                    initial={false}
                    animate={{
                      x: callout.clamped.x,
                      y: callout.clamped.y,
                      width: callout.clamped.width,
                      height: callout.clamped.height,
                    }}
                    transition={
                      disableMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 260, damping: 28 }
                    }
                    rx="2.4"
                    ry="3.2"
                    fill="black"
                  />
                </mask>
              </defs>

              <rect
                x="0"
                y="0"
                width="100"
                height="100"
                fill={tokens.isDark ? '#030508' : '#0F172A'}
                fillOpacity={clampedDim}
                mask={`url(#${maskId})`}
              />

              {/* Crisp Illuminated Aperture Frame */}
              <motion.rect
                initial={false}
                animate={{
                  x: callout.clamped.x,
                  y: callout.clamped.y,
                  width: callout.clamped.width,
                  height: callout.clamped.height,
                }}
                transition={
                  disableMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 260, damping: 28 }
                }
                rx="2.4"
                ry="3.2"
                fill="none"
                stroke={tokens.accent}
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: '1.8px' }}
              />
            </svg>

            {/* Smart-Anchored Floating Explanation Card */}
            <motion.div
              key={activeRegion.id}
              initial={disableMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: disableMotion ? 0 : 0.24 }}
              style={{
                left: `${callout.anchorX}%`,
                top: `${callout.anchorY}%`,
                transform:
                  callout.calloutSide === 'bottom'
                    ? 'translate(-50%, 0%)'
                    : callout.calloutSide === 'top'
                      ? 'translate(-50%, -100%)'
                      : callout.calloutSide === 'right'
                        ? 'translate(0%, -50%)'
                        : 'translate(-100%, -50%)',
                backgroundColor: tokens.isDark ? 'rgba(12, 16, 26, 0.94)' : 'rgba(255, 255, 255, 0.96)',
                borderColor: tokens.accent,
                borderRadius: '6px',
              }}
              className="pointer-events-none absolute z-20 max-w-[230px] border px-2.5 py-1.5 shadow-lg"
            >
              <div
                style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
                className="text-[10px] font-semibold tracking-[0.03em]"
              >
                {activeRegion.label}
              </div>
              {activeRegion.detail && (
                <div
                  style={{ color: tokens.inkPrimary }}
                  className="text-[10.5px] leading-snug mt-0.5"
                >
                  {activeRegion.detail}
                </div>
              )}
            </motion.div>
          </>
        )}

        {/* Print Mode Static Outlines (full visibility, zero black scrim) */}
        {effectivePrintMode && (
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {regions.map((r, idx) => (
              <rect
                key={r.id}
                x={r.x}
                y={r.y}
                width={r.width}
                height={r.height}
                rx="2"
                fill="none"
                stroke={tokens.seriesPalette[idx % tokens.seriesPalette.length]}
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: '1.5px' }}
                strokeDasharray="4 2"
              />
            ))}
          </svg>
        )}
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {lens}
      </SlideMorphElement>
    );
  }

  return lens;
}
