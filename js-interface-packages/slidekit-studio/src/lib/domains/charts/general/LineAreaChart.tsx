'use client';

import { useEffect, useId, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SvgPathDraw } from '../../../primitives/animation/SvgPathDraw';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { LineChartSeries } from '../../../primitives/shared/charts/types';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import {
  buildAreaPath,
  buildLinearPath,
  buildMonotoneSplinePath,
  computeNiceTicks,
  formatMetricValue,
} from '../../../primitives/shared/charts/utils';
import { type ChartPoint2D } from '../../../primitives/shared/utils';

export interface LineAreaChartProps {
  /** Ordered X-axis labels (e.g., epochs, quarters, input sizes). */
  labels: string[];
  /** One or more numeric series matching `labels.length`. */
  series: LineChartSeries[];
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Optional unit suffix (e.g., `"%"`, `"ms"`, `"loss"`). */
  unit?: string;
  /** Curve interpolation mode: Fritsch–Carlson monotone spline (`'smooth'`) or `'linear'`. Defaults to `'smooth'`. */
  curve?: 'smooth' | 'linear';
  /** Renders subtle vertical gradient fill under the primary series. Defaults to `true`. */
  showArea?: boolean;
  /** Shows circular data point markers. Defaults to `true`. */
  showPoints?: boolean;
  /** Optional horizontal benchmark threshold line. */
  benchmark?: { value: number; label: string };
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Progressively draws / focuses series via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces complete instant render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Keynote-grade multi-series SVG trend line & area chart primitive featuring
 * Fritsch–Carlson monotone splines, `SvgPathDraw` line-draw animation, direct end-of-line
 * series labels with collision de-confliction, and optional threshold reference lines.
 */
export function LineAreaChart({
  labels,
  series,
  title,
  subtitle,
  unit = '',
  curve = 'smooth',
  showArea = true,
  showPoints = true,
  benchmark,
  surface = 'editorial',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: LineAreaChartProps) {
  const uid = useId().replace(/:/g, '');
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck || series.length <= 0) return;
    return registerStep(series.length);
  }, [stepSync, isWithinDeck, series.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return series.length;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(series.length, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(series.length, currentStep)) : series.length;
  }, [effectivePrintMode, stepSync, activeStepProp, series.length, isWithinDeck, currentStep]);

  const scale = useMemo(() => {
    let minVal = Number.POSITIVE_INFINITY;
    let maxVal = Number.NEGATIVE_INFINITY;
    for (const s of series) {
      for (const v of s.values) {
        if (Number.isFinite(v)) {
          minVal = Math.min(minVal, v);
          maxVal = Math.max(maxVal, v);
        }
      }
    }
    if (benchmark && Number.isFinite(benchmark.value)) {
      minVal = Math.min(minVal, benchmark.value);
      maxVal = Math.max(maxVal, benchmark.value);
    }
    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal)) {
      return computeNiceTicks(0, 100, 4);
    }
    const anchorMin = minVal >= 0 && minVal < maxVal * 0.35 ? 0 : minVal;
    return computeNiceTicks(anchorMin, maxVal * 1.06, 4);
  }, [series, benchmark]);

  const viewW = 540;
  const viewH = 228;
  const pad = { top: 20, right: 96, bottom: 32, left: 46 };
  const plotW = viewW - pad.left - pad.right;
  const plotH = viewH - pad.top - pad.bottom;
  const span = Math.max(1e-6, scale.max - scale.min);

  const seriesGeometries = useMemo(() => {
    const count = Math.max(1, labels.length);
    const items = series.map((s, sIdx) => {
      const color = s.color ?? tokens.seriesPalette[sIdx % tokens.seriesPalette.length];
      const pts: ChartPoint2D[] = labels.map((_, idx) => {
        const raw = s.values[idx] ?? s.values[s.values.length - 1] ?? 0;
        const x = count === 1 ? pad.left + plotW / 2 : pad.left + (idx / (count - 1)) * plotW;
        const y = pad.top + plotH - ((raw - scale.min) / span) * plotH;
        return { x, y };
      });
      const lineD = curve === 'smooth' ? buildMonotoneSplinePath(pts) : buildLinearPath(pts);
      const areaD = buildAreaPath(pts, pad.top + plotH, curve === 'smooth');
      const lastPoint = pts[pts.length - 1] ?? { x: pad.left, y: pad.top + plotH };
      const lastValue = s.values[s.values.length - 1] ?? 0;
      return {
        series: s,
        color,
        pts,
        lineD,
        areaD,
        lastPoint,
        lastValue,
        labelY: lastPoint.y,
      };
    });

    // Resolve end-of-line label vertical collisions (>= 26px for two-line label + value stack)
    const minGap = 26;
    const sorted = [...items].sort((a, b) => a.labelY - b.labelY);
    for (let i = 1; i < sorted.length; i += 1) {
      if (sorted[i].labelY - sorted[i - 1].labelY < minGap) {
        sorted[i].labelY = sorted[i - 1].labelY + minGap;
      }
    }
    const maxBottom = pad.top + plotH - 6;
    if (sorted.length > 0 && sorted[sorted.length - 1].labelY > maxBottom) {
      const overflow = sorted[sorted.length - 1].labelY - maxBottom;
      for (const item of sorted) {
        item.labelY = Math.max(pad.top + 8, item.labelY - overflow);
      }
    }
    return items;
  }, [labels, series, tokens.seriesPalette, plotW, plotH, pad.left, pad.top, scale.min, span, curve]);

  const chart = (
    <div
      data-testid="line-area-chart"
      data-primitive="line-area-chart"
      data-surface={tokens.surface}
      data-curve={curve}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2 ${className}`}
    >
      {(title || subtitle) && (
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
          {unit && (
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[11px] shrink-0"
            >
              Đơn vị: {unit}
            </span>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label={title ?? 'Biểu đồ đường xu hướng'}
      >
        <defs>
          {seriesGeometries.map((geo, idx) => (
            <linearGradient
              key={geo.series.id}
              id={`line-area-grad-${uid}-${idx}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={geo.color} stopOpacity={tokens.isDark ? 0.24 : 0.16} />
              <stop offset="100%" stopColor={geo.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* Horizontal hairline gridlines & Y ticks */}
        {scale.ticks.map((tick) => {
          const y = pad.top + plotH - ((tick - scale.min) / span) * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                y1={y}
                x2={pad.left + plotW}
                y2={y}
                stroke={tick === scale.min ? tokens.borderStrong : tokens.gridLine}
                strokeWidth={tick === scale.min ? 1.2 : 1}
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

        {/* X axis labels */}
        {labels.map((label, idx) => {
          const x =
            labels.length === 1
              ? pad.left + plotW / 2
              : pad.left + (idx / (labels.length - 1)) * plotW;
          return (
            <text
              key={`${label}-${idx}`}
              x={x}
              y={pad.top + plotH + 18}
              textAnchor="middle"
              fill={tokens.inkSecondary}
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {label}
            </text>
          );
        })}

        {/* Optional Benchmark Line */}
        {benchmark && (() => {
          const y = pad.top + plotH - ((benchmark.value - scale.min) / span) * plotH;
          return (
            <g>
              <line
                x1={pad.left}
                y1={y}
                x2={pad.left + plotW}
                y2={y}
                stroke={tokens.warning}
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />
              <text
                x={pad.left + 4}
                y={y - 5}
                fill={tokens.warning}
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {benchmark.label}
              </text>
            </g>
          );
        })()}

        {/* Series Area + Keynote Line Draw + Markers + End Labels */}
        {seriesGeometries.map((geo, idx) => {
          const isReached = effectivePrintMode || !stepSync || effectiveStep >= idx + 1;
          const isCurrent = !effectivePrintMode && stepSync && effectiveStep === idx + 1;
          const seriesOpacity = !isReached ? 0.14 : stepSync && !isCurrent && effectiveStep > 0 && !effectivePrintMode ? 0.55 : 1;

          return (
            <g key={geo.series.id} style={{ opacity: seriesOpacity, transition: 'opacity 220ms ease' }}>
              {showArea && !geo.series.dashed && geo.areaD && (
                <motion.path
                  d={geo.areaD}
                  fill={`url(#line-area-grad-${uid}-${idx})`}
                  initial={disableMotion ? false : { opacity: 0 }}
                  animate={{ opacity: isReached ? 1 : 0 }}
                  transition={{ duration: disableMotion ? 0 : 0.45, delay: idx * 0.08 }}
                />
              )}

              {geo.series.dashed ? (
                <path
                  d={geo.lineD}
                  fill="none"
                  stroke={geo.color}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
              ) : (
                <SvgPathDraw
                  d={geo.lineD}
                  stroke={geo.color}
                  strokeWidth={2.4}
                  showPenTip={!disableMotion && idx === 0}
                  penTipColor={geo.color}
                  printMode={effectivePrintMode}
                  config={{ durationMs: 760, delayMs: idx * 140 }}
                />
              )}

              {showPoints &&
                geo.pts.map((pt, pIdx) => (
                  <circle
                    key={pIdx}
                    cx={pt.x}
                    cy={pt.y}
                    r={pIdx === geo.pts.length - 1 ? 3.8 : 2.6}
                    fill={tokens.panelBg}
                    stroke={geo.color}
                    strokeWidth={2}
                  />
                ))}

              {/* Direct End-of-Line Series Label */}
              <g>
                <text
                  x={geo.lastPoint.x + 8}
                  y={geo.labelY + 3.5}
                  fill={geo.color}
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {geo.series.label}
                </text>
                <text
                  x={geo.lastPoint.x + 8}
                  y={geo.labelY + 14.5}
                  fill={tokens.inkMuted}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatMetricValue(geo.lastValue, unit)}
                </text>
              </g>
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
