'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { BenchmarkBarItem } from '../../../primitives/shared/charts/types';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import { formatMetricValue } from '../../../primitives/shared/charts/utils';

export interface ProgressBenchmarkBarProps {
  /** Ranked comparison items (e.g., models, latency benchmarks, accuracy scores). */
  items: BenchmarkBarItem[];
  /** Optional card title. */
  title?: string;
  /** Optional subtitle or evaluation metric note. */
  subtitle?: string;
  /** Maximum scale domain; defaults to `max(items, baseline) * 1.08`. */
  maxValue?: number;
  /** Optional unit suffix appended to numeric values (e.g., `"%"`, `"tok/s"`, `"ms"`). */
  unit?: string;
  /** Optional vertical dashed baseline reference line. */
  baseline?: { value: number; label: string };
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Syncs focus row progression with `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static bar widths for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Horizontal comparative benchmark bar primitive engineered for ML evaluation,
 * latency comparisons, and product KPI rankings with aligned baseline markers.
 */
export function ProgressBenchmarkBar({
  items,
  title,
  subtitle,
  maxValue,
  unit = '',
  baseline,
  surface = 'editorial',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: ProgressBenchmarkBarProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck || items.length <= 0) return;
    return registerStep(items.length);
  }, [stepSync, isWithinDeck, items.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(items.length, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(items.length, currentStep)) : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, items.length, isWithinDeck, currentStep]);

  const resolvedMax = useMemo(() => {
    if (typeof maxValue === 'number' && maxValue > 0) return maxValue;
    let highest = baseline?.value ?? 0;
    for (const item of items) {
      highest = Math.max(highest, item.value);
    }
    return highest <= 0 ? 100 : highest * 1.08;
  }, [maxValue, items, baseline?.value]);

  const baselinePct =
    baseline && resolvedMax > 0
      ? Math.max(0, Math.min(100, (baseline.value / resolvedMax) * 100))
      : null;

  const hasStepFocus = !effectivePrintMode && stepSync && effectiveStep > 0;

  const card = (
    <div
      data-testid="progress-benchmark-bar"
      data-primitive="progress-benchmark-bar"
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-3 ${className}`}
    >
      {(title || subtitle || baseline) && (
        <div className="flex items-baseline justify-between gap-3">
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
          {baseline && (
            <span
              style={{ color: tokens.warning, fontFamily: tokens.fontMono }}
              className="text-[11px] font-semibold tabular-nums shrink-0"
            >
              {baseline.label}: {formatMetricValue(baseline.value, unit)}
            </span>
          )}
        </div>
      )}

      <div className="relative flex-1 flex flex-col justify-evenly gap-3 py-1">
        {items.map((item, idx) => {
          const pct = Math.max(0, Math.min(100, (item.value / resolvedMax) * 100));
          const isLead = Boolean(item.highlight);
          const isStepFocused = !hasStepFocus || effectiveStep - 1 === idx;
          const barColor =
            item.color ?? (isLead ? tokens.accent : tokens.seriesPalette[4]);
          const valueLabel = item.displayValue ?? formatMetricValue(item.value, unit);

          return (
            <div
              key={item.id}
              data-benchmark-index={idx}
              style={{
                opacity: isStepFocused ? 1 : 0.34,
                transition: 'opacity 180ms ease',
              }}
              className="space-y-1.5"
            >
              <div className="flex items-baseline justify-between gap-3 text-[13px]">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span
                    style={{ color: isLead ? tokens.inkPrimary : tokens.inkSecondary }}
                    className={`${isLead ? 'font-semibold' : 'font-medium'} truncate`}
                  >
                    {item.label}
                  </span>
                  {item.meta && (
                    <span
                      style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                      className="text-[11px] shrink-0"
                    >
                      {item.meta}
                    </span>
                  )}
                </div>

                <span
                  style={{
                    color: isLead ? tokens.accent : tokens.inkPrimary,
                    fontFamily: tokens.fontMono,
                  }}
                  className="text-[13px] font-semibold tabular-nums shrink-0"
                >
                  {valueLabel}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: tokens.panelElevatedBg,
                }}
                className="relative h-[11px] w-full rounded-[3px] overflow-visible"
              >
                <motion.div
                  initial={disableMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: pct / 100 }}
                  transition={{
                    duration: disableMotion ? 0 : 0.55,
                    delay: disableMotion ? 0 : idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformOrigin: 'left center',
                    backgroundColor: barColor,
                    opacity: isLead ? 1 : 0.62,
                  }}
                  className="h-full w-full rounded-[3px]"
                />

                {baselinePct !== null && (
                  <span
                    aria-hidden="true"
                    style={{
                      left: `${baselinePct}%`,
                      borderColor: tokens.warning,
                    }}
                    className="pointer-events-none absolute -top-1.5 -bottom-1.5 border-l-[1.5px] border-dashed"
                  />
                )}
              </div>
            </div>
          );
        })}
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
