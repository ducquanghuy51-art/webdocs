'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { MotionBlock } from '../../../primitives/animation/MotionBlock';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { DonutSegment } from '../../../primitives/shared/charts/types';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import { describeSvgArc } from '../../../primitives/shared/utils';
import { formatMetricValue } from '../../../primitives/shared/charts/utils';

export interface DonutGaugeRingProps {
  /** Segments to visualize (in `'gauge'` mode, the first segment drives the primary arc fill). */
  segments: DonutSegment[];
  /** Display mode: full 360° `'donut'` breakdown or 220° Apple Watch-style `'gauge'`. Defaults to `'donut'`. */
  mode?: 'donut' | 'gauge';
  /** Maximum value for `'gauge'` mode. Defaults to `100`. */
  maxValue?: number;
  /** Optional card title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Hero value rendered inside the ring center (defaults to total sum in donut or primary % in gauge). */
  centerValue?: string | number;
  /** Quiet label beneath the center hero value. */
  centerLabel?: string;
  /** Optional unit suffix for segment breakdown values. */
  unit?: string;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Focuses individual segments in sequence via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Renders full opacity without transition delay in print/PDF export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Apple Keynote-grade Donut & Precision Arc Gauge primitive rendered purely with SVG arcs,
 * animated center odometer numeral (`number-counter-roll`), and tabular breakdown legend.
 */
export function DonutGaugeRing({
  segments,
  mode = 'donut',
  maxValue = 100,
  title,
  subtitle,
  centerValue,
  centerLabel,
  unit = '',
  surface = 'editorial',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: DonutGaugeRingProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck || segments.length <= 0) return;
    return registerStep(segments.length);
  }, [stepSync, isWithinDeck, segments.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(segments.length, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(segments.length, currentStep)) : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, segments.length, isWithinDeck, currentStep]);

  const total = useMemo(
    () => segments.reduce((acc, seg) => acc + Math.max(0, seg.value), 0),
    [segments],
  );

  const cx = 92;
  const cy = 92;
  const radius = 68;
  const strokeWidth = 17;

  const donutArcs = useMemo(() => {
    const safeTotal = total > 0 ? total : 1;
    const gapDeg = segments.length > 1 ? 3 : 0;
    let cursor = 0;

    return segments.map((seg, idx) => {
      const share = Math.max(0, seg.value) / safeTotal;
      const sweep = share * 360;
      const startDeg = cursor + gapDeg / 2;
      const endDeg = cursor + Math.max(gapDeg + 0.5, sweep) - gapDeg / 2;
      cursor += sweep;
      return {
        segment: seg,
        color: seg.color ?? tokens.seriesPalette[idx % tokens.seriesPalette.length],
        sharePct: share * 100,
        d: describeSvgArc(cx, cy, radius, startDeg, endDeg),
      };
    });
  }, [segments, total, tokens.seriesPalette]);

  const gaugeSpec = useMemo(() => {
    const startAngle = -115;
    const endAngle = 115;
    const totalSweep = endAngle - startAngle;
    const primary = segments[0];
    const ratio = Math.max(0, Math.min(1, (primary?.value ?? 0) / Math.max(1e-6, maxValue)));
    const activeEnd = startAngle + totalSweep * ratio;
    return {
      trackD: describeSvgArc(cx, cy, radius, startAngle, endAngle),
      valueD: ratio > 0.005 ? describeSvgArc(cx, cy, radius, startAngle, activeEnd) : '',
      color: primary?.color ?? tokens.accent,
      ratioPct: ratio * 100,
    };
  }, [segments, maxValue, tokens.accent]);

  const resolvedCenterDisplay =
    centerValue !== undefined
      ? String(centerValue)
      : mode === 'gauge'
        ? `${gaugeSpec.ratioPct.toFixed(1).replace(/\.0$/, '')}%`
        : formatMetricValue(total, unit);

  const hasFocus = !effectivePrintMode && stepSync && effectiveStep > 0;

  const card = (
    <div
      data-testid="donut-gauge-ring"
      data-primitive="donut-gauge-ring"
      data-surface={tokens.surface}
      data-mode={mode}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2.5 ${className}`}
    >
      {(title || subtitle) && (
        <div className="min-w-0">
          {title && (
            <div
              style={{ color: tokens.inkPrimary }}
              className="text-[13.5px] font-semibold tracking-[-0.01em] truncate"
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div style={{ color: tokens.inkMuted }} className="text-[11.5px] truncate">
              {subtitle}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-5">
        {/* SVG Ring */}
        <div className="relative w-[176px] h-[176px] shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 184 184"
            className="w-full h-full block"
            role="img"
            aria-label={title ?? 'Biểu đồ vòng tỷ trọng'}
          >
            {mode === 'gauge' ? (
              <>
                <path
                  d={gaugeSpec.trackD}
                  fill="none"
                  stroke={tokens.panelElevatedBg}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />
                {gaugeSpec.valueD && (
                  <motion.path
                    d={gaugeSpec.valueD}
                    fill="none"
                    stroke={gaugeSpec.color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    initial={disableMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: disableMotion ? 0 : 0.72,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                )}
              </>
            ) : (
              donutArcs.map((arc, idx) => {
                const focused = !hasFocus || effectiveStep - 1 === idx;
                return (
                  <motion.path
                    key={arc.segment.id}
                    d={arc.d}
                    fill="none"
                    stroke={arc.color}
                    strokeWidth={focused && hasFocus ? strokeWidth + 3 : strokeWidth}
                    strokeLinecap="butt"
                    initial={disableMotion ? false : { pathLength: 0, opacity: 0.5 }}
                    animate={{
                      pathLength: 1,
                      opacity: focused ? 0.96 : 0.25,
                    }}
                    transition={{
                      duration: disableMotion ? 0 : 0.56,
                      delay: disableMotion ? 0 : idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                );
              })
            )}
          </svg>

          {/* Center Hero Numeral */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 pointer-events-none">
            <div
              style={{ color: tokens.inkPrimary, fontFamily: tokens.fontMono }}
              className="text-[22px] font-bold tracking-[-0.03em] leading-none tabular-nums"
            >
              <MotionBlock
                animation="number-counter-roll"
                trigger="on-mount"
                printMode={effectivePrintMode}
                config={{ durationMs: 680 }}
              >
                {resolvedCenterDisplay}
              </MotionBlock>
            </div>
            {centerLabel && (
              <span
                style={{ color: tokens.inkMuted }}
                className="text-[10.5px] leading-tight mt-1.5 max-w-[96px] truncate"
              >
                {centerLabel}
              </span>
            )}
          </div>
        </div>

        {/* Breakdown List */}
        <div className="flex-1 min-w-0 divide-y" style={{ borderColor: tokens.border }}>
          {donutArcs.map((arc, idx) => {
            const focused = !hasFocus || effectiveStep - 1 === idx;
            return (
              <div
                key={arc.segment.id}
                style={{
                  borderColor: tokens.border,
                  opacity: focused ? 1 : 0.36,
                }}
                className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2 transition-opacity duration-200"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: arc.color }}
                    className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                  />
                  <div className="min-w-0">
                    <div
                      style={{ color: tokens.inkPrimary }}
                      className="text-[12.5px] font-medium truncate"
                    >
                      {arc.segment.label}
                    </div>
                    {arc.segment.detail && (
                      <div style={{ color: tokens.inkMuted }} className="text-[11px] truncate">
                        {arc.segment.detail}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  style={{ fontFamily: tokens.fontMono }}
                  className="text-right tabular-nums shrink-0"
                >
                  <div style={{ color: tokens.inkPrimary }} className="text-[12px] font-semibold">
                    {formatMetricValue(arc.segment.value, unit)}
                  </div>
                  <div style={{ color: tokens.inkMuted }} className="text-[10.5px]">
                    {arc.sharePct.toFixed(1)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {card}
      </SlideMorphElement>
    );
  }

  return card;
}
