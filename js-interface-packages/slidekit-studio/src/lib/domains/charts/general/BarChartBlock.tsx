'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { BarChartSeries } from '../../../primitives/shared/charts/types';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import { computeNiceTicks, formatMetricValue } from '../../../primitives/shared/charts/utils';

export interface BarChartBlockProps {
  /** Category labels along the primary axis. */
  categories: string[];
  /** One or more numeric data series matching `categories.length`. */
  series: BarChartSeries[];
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle or unit context. */
  subtitle?: string;
  /** Optional unit suffix for axis & direct value labels (e.g., `"%"`, `"ms"`). */
  unit?: string;
  /** Chart orientation (`'vertical'` columns or `'horizontal'` bars). Defaults to `'vertical'`. */
  orientation?: 'vertical' | 'horizontal';
  /** Multi-series layout mode (`'grouped'` or `'stacked'`). Defaults to `'grouped'`. */
  variant?: 'grouped' | 'stacked';
  /** Renders direct tabular value labels on bars. Defaults to `true`. */
  showValues?: boolean;
  /** Optional 0-based category index to emphasize statically. */
  highlightCategoryIndex?: number;
  /** Optional dashed reference baseline line. */
  baseline?: { value: number; label?: string };
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Connects series/category focus progression to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Pure-SVG vertical/horizontal, grouped/stacked bar chart primitive inspired by
 * Apple Keynote & PowerPoint charts with direct `tabular-nums` labels and hairline gridlines.
 */
export function BarChartBlock({
  categories,
  series,
  title,
  subtitle,
  unit = '',
  orientation = 'vertical',
  variant = 'grouped',
  showValues = true,
  highlightCategoryIndex,
  baseline,
  surface = 'editorial',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: BarChartBlockProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const isMultiSeries = series.length > 1;
  const stepCount = isMultiSeries ? series.length : categories.length;

  useEffect(() => {
    if (!stepSync || !isWithinDeck || stepCount <= 0) return;
    return registerStep(stepCount);
  }, [stepSync, isWithinDeck, stepCount, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(stepCount, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(stepCount, currentStep)) : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, stepCount, isWithinDeck, currentStep]);

  const maxRawValue = useMemo(() => {
    let highest = baseline?.value ?? 0;
    for (let catIdx = 0; catIdx < categories.length; catIdx += 1) {
      if (variant === 'stacked' && isMultiSeries) {
        let sum = 0;
        for (const s of series) {
          sum += Math.max(0, s.values[catIdx] ?? 0);
        }
        highest = Math.max(highest, sum);
      } else {
        for (const s of series) {
          highest = Math.max(highest, s.values[catIdx] ?? 0);
        }
      }
    }
    return highest <= 0 ? 10 : highest;
  }, [categories.length, series, variant, isMultiSeries, baseline?.value]);

  const scale = useMemo(() => computeNiceTicks(0, maxRawValue * 1.08, 4), [maxRawValue]);
  const span = Math.max(1e-6, scale.max - scale.min);

  const viewW = 520;
  const viewH = 228;
  const isHorizontal = orientation === 'horizontal';
  const pad = isHorizontal
    ? { top: 14, right: 48, bottom: 26, left: 102 }
    : { top: 24, right: 16, bottom: 32, left: 46 };
  const plotW = viewW - pad.left - pad.right;
  const plotH = viewH - pad.top - pad.bottom;

  const getSeriesColor = (sIdx: number) =>
    series[sIdx]?.color ?? tokens.seriesPalette[sIdx % tokens.seriesPalette.length];

  const isHighlightedBar = (catIdx: number, sIdx: number): boolean => {
    if (effectivePrintMode) return true;
    if (stepSync && effectiveStep > 0) {
      return isMultiSeries ? sIdx === effectiveStep - 1 : catIdx === effectiveStep - 1;
    }
    if (typeof highlightCategoryIndex === 'number') {
      return catIdx === highlightCategoryIndex;
    }
    return true;
  };

  const hasFocusFilter =
    !effectivePrintMode &&
    ((stepSync && effectiveStep > 0) || typeof highlightCategoryIndex === 'number');

  const chart = (
    <div
      data-testid="bar-chart-block"
      data-primitive="bar-chart-block"
      data-surface={tokens.surface}
      data-orientation={orientation}
      data-variant={variant}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2 ${className}`}
    >
      {(title || subtitle || isMultiSeries) && (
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

          {isMultiSeries && (
            <div className="flex items-center gap-3.5 shrink-0 text-[11px]">
              {series.map((s, sIdx) => {
                const active = !hasFocusFilter || !stepSync || sIdx === effectiveStep - 1;
                return (
                  <span
                    key={s.id}
                    style={{ color: tokens.inkSecondary, opacity: active ? 1 : 0.4 }}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: getSeriesColor(sIdx) }}
                      className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                    />
                    {s.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label={title ?? 'Biểu đồ cột'}
      >
        {/* Gridlines & Numeric Ticks */}
        {scale.ticks.map((tick) => {
          const ratio = (tick - scale.min) / span;
          if (isHorizontal) {
            const x = pad.left + ratio * plotW;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={pad.top + plotH}
                  stroke={tick === 0 ? tokens.borderStrong : tokens.gridLine}
                  strokeWidth={tick === 0 ? 1.2 : 1}
                />
                <text
                  x={x}
                  y={pad.top + plotH + 16}
                  textAnchor="middle"
                  fill={tokens.inkMuted}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatMetricValue(tick, unit)}
                </text>
              </g>
            );
          }

          const y = pad.top + plotH - ratio * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                y1={y}
                x2={pad.left + plotW}
                y2={y}
                stroke={tick === 0 ? tokens.borderStrong : tokens.gridLine}
                strokeWidth={tick === 0 ? 1.2 : 1}
              />
              <text
                x={pad.left - 8}
                y={y + 3.5}
                textAnchor="end"
                fill={tokens.inkMuted}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatMetricValue(tick, '')}
              </text>
            </g>
          );
        })}

        {/* Optional Dashed Baseline */}
        {baseline && (() => {
          const ratio = Math.max(0, Math.min(1, (baseline.value - scale.min) / span));
          if (isHorizontal) {
            const x = pad.left + ratio * plotW;
            return (
              <g>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={pad.top + plotH}
                  stroke={tokens.warning}
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />
                {baseline.label && (
                  <text
                    x={x + 5}
                    y={pad.top + 9}
                    fill={tokens.warning}
                    stroke={tokens.panelBg}
                    strokeWidth="3.5"
                    paintOrder="stroke"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {baseline.label}
                  </text>
                )}
              </g>
            );
          }
          const y = pad.top + plotH - ratio * plotH;
          return (
            <g>
              <line
                x1={pad.left}
                y1={y}
                x2={pad.left + plotW}
                y2={y}
                stroke={tokens.warning}
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              {baseline.label && (
                <text
                  x={pad.left + 6}
                  y={y - 5}
                  textAnchor="start"
                  fill={tokens.warning}
                  stroke={tokens.panelBg}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {baseline.label}
                </text>
              )}
            </g>
          );
        })()}

        {/* Bars */}
        {categories.map((catLabel, catIdx) => {
          const slotSize = (isHorizontal ? plotH : plotW) / Math.max(1, categories.length);
          const groupPad = Math.min(16, slotSize * 0.2);
          const usableSlot = Math.max(8, slotSize - groupPad * 2);

          if (!isHorizontal) {
            const slotX = pad.left + catIdx * slotSize;
            const centerX = slotX + slotSize / 2;

            if (variant === 'stacked' && isMultiSeries) {
              let runningVal = 0;
              const barW = Math.min(48, usableSlot);
              const barX = centerX - barW / 2;
              const totalVal = series.reduce((acc, s) => acc + Math.max(0, s.values[catIdx] ?? 0), 0);

              return (
                <g key={catLabel}>
                  {series.map((s, sIdx) => {
                    const val = Math.max(0, s.values[catIdx] ?? 0);
                    const yBottom = pad.top + plotH - ((runningVal - scale.min) / span) * plotH;
                    runningVal += val;
                    const yTop = pad.top + plotH - ((runningVal - scale.min) / span) * plotH;
                    const h = Math.max(0, yBottom - yTop);
                    const focused = isHighlightedBar(catIdx, sIdx);

                    return (
                      <motion.rect
                        key={s.id}
                        x={barX}
                        width={barW}
                        rx={sIdx === series.length - 1 ? 3 : 0}
                        fill={getSeriesColor(sIdx)}
                        initial={disableMotion ? false : { y: pad.top + plotH, height: 0, opacity: 0.7 }}
                        animate={{
                          y: yTop,
                          height: h,
                          opacity: hasFocusFilter ? (focused ? 1 : 0.25) : 0.94,
                        }}
                        transition={{
                          duration: disableMotion ? 0 : 0.45,
                          delay: disableMotion ? 0 : catIdx * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    );
                  })}

                  {showValues && (
                    <text
                      x={centerX}
                      y={pad.top + plotH - ((totalVal - scale.min) / span) * plotH - 6}
                      textAnchor="middle"
                      fill={tokens.inkSecondary}
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatMetricValue(totalVal, unit)}
                    </text>
                  )}

                  <text
                    x={centerX}
                    y={pad.top + plotH + 18}
                    textAnchor="middle"
                    fill={tokens.inkSecondary}
                    fontSize="11"
                  >
                    {catLabel}
                  </text>
                </g>
              );
            }

            // Vertical single or grouped bars
            const subGap = isMultiSeries ? 4 : 0;
            const barW = Math.min(
              isMultiSeries ? 24 : 46,
              (usableSlot - subGap * (series.length - 1)) / Math.max(1, series.length),
            );
            const totalBarsW = barW * series.length + subGap * (series.length - 1);
            const startX = centerX - totalBarsW / 2;

            return (
              <g key={catLabel}>
                {series.map((s, sIdx) => {
                  const val = Math.max(0, s.values[catIdx] ?? 0);
                  const ratio = (val - scale.min) / span;
                  const h = Math.max(1, ratio * plotH);
                  const y = pad.top + plotH - h;
                  const x = startX + sIdx * (barW + subGap);
                  const focused = isHighlightedBar(catIdx, sIdx);

                  return (
                    <g key={s.id}>
                      <motion.rect
                        x={x}
                        width={barW}
                        rx={3}
                        fill={getSeriesColor(sIdx)}
                        initial={disableMotion ? false : { y: pad.top + plotH, height: 0 }}
                        animate={{
                          y,
                          height: h,
                          opacity: hasFocusFilter ? (focused ? 1 : 0.26) : 0.94,
                        }}
                        transition={{
                          duration: disableMotion ? 0 : 0.45,
                          delay: disableMotion ? 0 : (catIdx * series.length + sIdx) * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                      {showValues && (
                        <text
                          x={x + barW / 2}
                          y={y - 6}
                          textAnchor="middle"
                          fill={focused ? tokens.inkPrimary : tokens.inkMuted}
                          opacity={hasFocusFilter && !focused ? 0.35 : 1}
                          fontSize={isMultiSeries ? '9.5' : '10.5'}
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {formatMetricValue(val, unit)}
                        </text>
                      )}
                    </g>
                  );
                })}
                <text
                  x={centerX}
                  y={pad.top + plotH + 18}
                  textAnchor="middle"
                  fill={tokens.inkSecondary}
                  fontSize="11"
                >
                  {catLabel}
                </text>
              </g>
            );
          }

          // Horizontal bars
          const slotY = pad.top + catIdx * slotSize;
          const centerY = slotY + slotSize / 2;
          const subGap = isMultiSeries ? 3 : 0;
          const barH = Math.min(
            isMultiSeries ? 14 : 24,
            (usableSlot - subGap * (series.length - 1)) / Math.max(1, series.length),
          );
          const totalBarsH = barH * series.length + subGap * (series.length - 1);
          const startY = centerY - totalBarsH / 2;

          return (
            <g key={catLabel}>
              <text
                x={pad.left - 10}
                y={centerY + 4}
                textAnchor="end"
                fill={tokens.inkSecondary}
                fontSize="11"
              >
                {catLabel}
              </text>
              {series.map((s, sIdx) => {
                const val = Math.max(0, s.values[catIdx] ?? 0);
                const w = Math.max(2, ((val - scale.min) / span) * plotW);
                const y = startY + sIdx * (barH + subGap);
                const focused = isHighlightedBar(catIdx, sIdx);

                return (
                  <g key={s.id}>
                    <motion.rect
                      x={pad.left}
                      y={y}
                      height={barH}
                      rx={3}
                      fill={getSeriesColor(sIdx)}
                      initial={disableMotion ? false : { width: 0 }}
                      animate={{
                        width: w,
                        opacity: hasFocusFilter ? (focused ? 1 : 0.26) : 0.94,
                      }}
                      transition={{
                        duration: disableMotion ? 0 : 0.45,
                        delay: disableMotion ? 0 : catIdx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    {showValues && (
                      <text
                        x={pad.left + w + 6}
                        y={y + barH / 2 + 3.5}
                        fill={focused ? tokens.inkPrimary : tokens.inkMuted}
                        opacity={hasFocusFilter && !focused ? 0.35 : 1}
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatMetricValue(val, unit)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {chart}
      </SlideMorphElement>
    );
  }

  return chart;
}
