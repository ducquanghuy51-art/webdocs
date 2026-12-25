'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../../core/state/StepContext';
import { SlideMorphElement } from '../../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../../../primitives/shared/tokens';
import type { PrimitiveSurface } from '../../../primitives/shared/types';
import type { ScatterPoint } from '../../../primitives/shared/charts/types';
import {
  computeLinearRegression,
  computeNiceTicks,
  formatMetricValue,
} from '../../../primitives/shared/charts/utils';

export interface ScatterPlotMatrixProps {
  /** 2D coordinate points with optional bubble size, group, and highlight callout label. */
  points: ScatterPoint[];
  /** Optional X-axis title. */
  xLabel?: string;
  /** Optional Y-axis title. */
  yLabel?: string;
  /** Optional X-axis unit suffix. */
  xUnit?: string;
  /** Optional Y-axis unit suffix. */
  yUnit?: string;
  /** Optional chart title. */
  title?: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Draws Ordinary Least Squares linear regression trendline with R² annotation. Defaults to `true`. */
  showRegression?: boolean;
  /** Optional quadrant divider coordinates. */
  quadrantLines?: { x: number; y: number };
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Progressively highlights groups or highlighted points via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Optional explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces complete static output for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Pure-SVG 2D XY Scatter & Bubble plot primitive with automatic nice axis scaling,
 * OLS linear regression trendline + R², quadrant reference dividers, and smart callout labels.
 */
export function ScatterPlotMatrix({
  points,
  xLabel,
  yLabel,
  xUnit = '',
  yUnit = '',
  title,
  subtitle,
  showRegression = true,
  quadrantLines,
  surface = 'editorial',
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: ScatterPlotMatrixProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const groups = useMemo(() => {
    const seen: string[] = [];
    for (const pt of points) {
      const g = pt.group ?? 'default';
      if (!seen.includes(g)) seen.push(g);
    }
    return seen;
  }, [points]);

  useEffect(() => {
    if (!stepSync || !isWithinDeck || groups.length <= 0) return;
    return registerStep(groups.length);
  }, [stepSync, isWithinDeck, groups.length, registerStep]);

  const effectiveStep = useMemo(() => {
    if (effectivePrintMode || !stepSync) return 0;
    if (typeof activeStepProp === 'number' && Number.isFinite(activeStepProp)) {
      return Math.max(0, Math.min(groups.length, activeStepProp));
    }
    return isWithinDeck ? Math.max(0, Math.min(groups.length, currentStep)) : 0;
  }, [effectivePrintMode, stepSync, activeStepProp, groups.length, isWithinDeck, currentStep]);

  const { xScale, yScale, minSize, maxSize } = useMemo(() => {
    if (points.length === 0) {
      return {
        xScale: computeNiceTicks(0, 100, 4),
        yScale: computeNiceTicks(0, 100, 4),
        minSize: 1,
        maxSize: 1,
      };
    }
    let minX = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    let loS = Number.POSITIVE_INFINITY;
    let hiS = Number.NEGATIVE_INFINITY;

    for (const pt of points) {
      minX = Math.min(minX, pt.x);
      maxX = Math.max(maxX, pt.x);
      minY = Math.min(minY, pt.y);
      maxY = Math.max(maxY, pt.y);
      if (typeof pt.size === 'number') {
        loS = Math.min(loS, pt.size);
        hiS = Math.max(hiS, pt.size);
      }
    }

    const xPad = Math.max(1, (maxX - minX) * 0.08);
    const yPad = Math.max(1, (maxY - minY) * 0.1);
    return {
      xScale: computeNiceTicks(Math.max(0, minX - xPad), maxX + xPad, 4),
      yScale: computeNiceTicks(Math.max(0, minY - yPad), maxY + yPad, 4),
      minSize: Number.isFinite(loS) ? loS : 1,
      maxSize: Number.isFinite(hiS) ? hiS : 1,
    };
  }, [points]);

  const regression = useMemo(
    () => (showRegression ? computeLinearRegression(points) : null),
    [showRegression, points],
  );

  const viewW = 520;
  const viewH = 228;
  const pad = { top: 18, right: 24, bottom: 38, left: 52 };
  const plotW = viewW - pad.left - pad.right;
  const plotH = viewH - pad.top - pad.bottom;
  const xSpan = Math.max(1e-6, xScale.max - xScale.min);
  const ySpan = Math.max(1e-6, yScale.max - yScale.min);

  const mapX = (val: number) => pad.left + ((val - xScale.min) / xSpan) * plotW;
  const mapY = (val: number) => pad.top + plotH - ((val - yScale.min) / ySpan) * plotH;

  const getGroupColor = (group?: string) => {
    const idx = groups.indexOf(group ?? 'default');
    return tokens.seriesPalette[(idx >= 0 ? idx : 0) % tokens.seriesPalette.length];
  };

  const mapRadius = (size?: number) => {
    if (typeof size !== 'number') return 5;
    if (maxSize === minSize) return 7;
    const norm = (size - minSize) / (maxSize - minSize);
    return 4.5 + norm * 7.5;
  };

  const hasGroupFocus = !effectivePrintMode && stepSync && effectiveStep > 0 && groups.length > 1;
  const showGroupLegend = groups.length > 1 || (groups.length === 1 && groups[0] !== 'default');

  const chart = (
    <div
      data-testid="scatter-plot-matrix"
      data-primitive="scatter-plot-matrix"
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2 ${className}`}
    >
      {(title || subtitle || showGroupLegend || regression) && (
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

          <div className="flex items-center gap-3 shrink-0 text-[11px]">
            {showGroupLegend &&
              groups.map((grp, idx) => (
                <span
                  key={grp}
                  style={{
                    color: tokens.inkSecondary,
                    opacity: !hasGroupFocus || effectiveStep - 1 === idx ? 1 : 0.35,
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: tokens.seriesPalette[idx % tokens.seriesPalette.length],
                    }}
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                  />
                  {grp}
                </span>
              ))}

            {regression && (
              <span
                style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                className="tabular-nums whitespace-nowrap"
              >
                R² = {regression.r2.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label={title ?? 'Biểu đồ phân tán XY'}
      >
        {/* Gridlines */}
        {yScale.ticks.map((tick) => {
          const y = mapY(tick);
          return (
            <g key={`y-${tick}`}>
              <line
                x1={pad.left}
                y1={y}
                x2={pad.left + plotW}
                y2={y}
                stroke={tick === yScale.min ? tokens.borderStrong : tokens.gridLine}
                strokeWidth={tick === yScale.min ? 1.2 : 1}
              />
              <text
                x={pad.left - 8}
                y={y + 3.5}
                textAnchor="end"
                fill={tokens.inkMuted}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatMetricValue(tick, '')}
              </text>
            </g>
          );
        })}

        {xScale.ticks.map((tick) => {
          const x = mapX(tick);
          return (
            <g key={`x-${tick}`}>
              <line
                x1={x}
                y1={pad.top}
                x2={x}
                y2={pad.top + plotH}
                stroke={tick === xScale.min ? tokens.borderStrong : tokens.gridLine}
                strokeWidth={tick === xScale.min ? 1.2 : 1}
              />
              <text
                x={x}
                y={pad.top + plotH + 15}
                textAnchor="middle"
                fill={tokens.inkMuted}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatMetricValue(tick, '')}
              </text>
            </g>
          );
        })}

        {/* Axis Titles */}
        {xLabel && (
          <text
            x={pad.left + plotW / 2}
            y={viewH - 4}
            textAnchor="middle"
            fill={tokens.inkSecondary}
            fontSize="10.5"
            fontWeight="500"
          >
            {xLabel}
            {xUnit ? ` (${xUnit})` : ''}
          </text>
        )}
        {yLabel && (
          <text
            x={13}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fill={tokens.inkSecondary}
            fontSize="10.5"
            fontWeight="500"
            transform={`rotate(-90 13 ${pad.top + plotH / 2})`}
          >
            {yLabel}
            {yUnit ? ` (${yUnit})` : ''}
          </text>
        )}

        {/* Quadrant Dividers */}
        {quadrantLines && (
          <g>
            <line
              x1={mapX(quadrantLines.x)}
              y1={pad.top}
              x2={mapX(quadrantLines.x)}
              y2={pad.top + plotH}
              stroke={tokens.borderStrong}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1={pad.left}
              y1={mapY(quadrantLines.y)}
              x2={pad.left + plotW}
              y2={mapY(quadrantLines.y)}
              stroke={tokens.borderStrong}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </g>
        )}

        {/* OLS Linear Regression Line */}
        {regression && (() => {
          const y1 = Math.max(yScale.min, Math.min(yScale.max, regression.slope * xScale.min + regression.intercept));
          const y2 = Math.max(yScale.min, Math.min(yScale.max, regression.slope * xScale.max + regression.intercept));
          return (
            <line
              x1={mapX(xScale.min)}
              y1={mapY(y1)}
              x2={mapX(xScale.max)}
              y2={mapY(y2)}
              stroke={tokens.accent}
              strokeOpacity={0.62}
              strokeWidth="1.75"
              strokeDasharray="5 4"
            />
          );
        })()}

        {/* Scatter Points */}
        {points.map((pt, idx) => {
          const cx = mapX(pt.x);
          const cy = mapY(pt.y);
          const r = mapRadius(pt.size);
          const color = getGroupColor(pt.group);
          const gIdx = groups.indexOf(pt.group ?? 'default');
          const focused = !hasGroupFocus || effectiveStep - 1 === gIdx;
          const placeLeft = cx > pad.left + plotW * 0.72;

          return (
            <g key={pt.id}>
              <motion.circle
                cx={cx}
                cy={cy}
                r={r}
                fill={color}
                fillOpacity={pt.highlight ? 0.92 : 0.68}
                stroke={pt.highlight ? tokens.inkPrimary : color}
                strokeWidth={pt.highlight ? 1.8 : 1.2}
                initial={disableMotion ? false : { scale: 0.4, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: focused ? 1 : 0.2,
                }}
                transition={{
                  duration: disableMotion ? 0 : 0.35,
                  delay: disableMotion ? 0 : idx * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {pt.label && pt.highlight && (
                <text
                  x={placeLeft ? cx - r - 6 : cx + r + 6}
                  y={cy + 3.5}
                  textAnchor={placeLeft ? 'end' : 'start'}
                  fill={tokens.inkPrimary}
                  stroke={tokens.panelBg}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  opacity={focused ? 1 : 0.25}
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {pt.label}
                </text>
              )}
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
