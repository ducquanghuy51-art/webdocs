'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { QuadrantPointItem } from './types';

export interface MatrixQuadrant2x2Props {
  /** Axis labels for horizontal (`xAxis`) and vertical (`yAxis`) dimensions. */
  xAxis: string;
  yAxis: string;
  /** Four quadrant labels positioned inside each corner `[topLeft, topRight, bottomLeft, bottomRight]`. */
  quadrants: [string, string, string, string];
  /** Items positioned in normalized `[0, 100]` `(x, y)` coordinates. */
  items: QuadrantPointItem[];
  /** Optional card title. */
  title?: string;
  /** Optional card subtitle. */
  subtitle?: string;
  /** Highlights quadrant items sequentially via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based active item override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Strategic 2×2 Quadrant Matrix primitive inspired by consulting & academic decks,
 * featuring directional axes, corner quadrant labels, and normalized `(x, y)` plotted anchors.
 */
export function MatrixQuadrant2x2({
  xAxis,
  yAxis,
  quadrants,
  items,
  title,
  subtitle,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: MatrixQuadrant2x2Props) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    items.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, items, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  const viewW = 540;
  const viewH = 224;
  const pad = { top: 18, right: 24, bottom: 28, left: 36 };
  const plotW = viewW - pad.left - pad.right;
  const plotH = viewH - pad.top - pad.bottom;
  const midX = pad.left + plotW / 2;
  const midY = pad.top + plotH / 2;

  const mapX = (v: number) => pad.left + (Math.max(4, Math.min(96, v)) / 100) * plotW;
  const mapY = (v: number) => pad.top + plotH - (Math.max(6, Math.min(94, v)) / 100) * plotH;

  const [topLeft, topRight, bottomLeft, bottomRight] = quadrants;

  const matrix = (
    <div
      data-testid="matrix-quadrant-2x2"
      data-primitive="matrix-quadrant-2x2"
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
      {(title || subtitle) && (
        <div className="flex items-baseline justify-between gap-3 shrink-0">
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
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[11px] shrink-0"
          >
            2×2 Matrix
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto flex-1 min-h-0 block overflow-visible"
        role="img"
        aria-label={title ?? 'Ma trận 4 góc phần tư'}
      >
        {/* Highlighted top-right optimal quadrant subtle tint */}
        <rect
          x={midX}
          y={pad.top}
          width={plotW / 2}
          height={plotH / 2}
          fill={tokens.accentSoft}
          opacity={0.65}
        />

        {/* Outer border & quadrant dividers */}
        <rect
          x={pad.left}
          y={pad.top}
          width={plotW}
          height={plotH}
          fill="none"
          stroke={tokens.border}
          strokeWidth="1"
          rx="4"
        />
        <line
          x1={midX}
          y1={pad.top}
          x2={midX}
          y2={pad.top + plotH}
          stroke={tokens.borderStrong}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <line
          x1={pad.left}
          y1={midY}
          x2={pad.left + plotW}
          y2={midY}
          stroke={tokens.borderStrong}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Quadrant corner titles */}
        <text x={pad.left + 10} y={pad.top + 15} fill={tokens.inkMuted} fontSize="10" fontWeight="600">
          {topLeft}
        </text>
        <text
          x={pad.left + plotW - 10}
          y={pad.top + 15}
          textAnchor="end"
          fill={tokens.accent}
          fontSize="10"
          fontWeight="700"
        >
          {topRight}
        </text>
        <text
          x={pad.left + 10}
          y={pad.top + plotH - 8}
          fill={tokens.inkMuted}
          fontSize="10"
          fontWeight="600"
        >
          {bottomLeft}
        </text>
        <text
          x={pad.left + plotW - 10}
          y={pad.top + plotH - 8}
          textAnchor="end"
          fill={tokens.inkMuted}
          fontSize="10"
          fontWeight="600"
        >
          {bottomRight}
        </text>

        {/* Directional Axis Titles */}
        <text
          x={pad.left + plotW / 2}
          y={viewH - 6}
          textAnchor="middle"
          fill={tokens.inkSecondary}
          fontSize="10.5"
          fontWeight="600"
        >
          {xAxis} →
        </text>
        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          fill={tokens.inkSecondary}
          fontSize="10.5"
          fontWeight="600"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
        >
          {yAxis} →
        </text>

        {/* Plotted Items */}
        {items.map((item, idx) => {
          const px = mapX(item.x);
          const py = mapY(item.y);
          const isFocused = !hasFocus || effectiveStep - 1 === idx;
          const isHighlight = Boolean(item.highlight);
          const placeLeft = item.x > 66;
          const dotColor = isHighlight
            ? tokens.accent
            : tokens.seriesPalette[(idx + 1) % tokens.seriesPalette.length];

          return (
            <motion.g
              key={item.id}
              data-quadrant-item={item.id}
              initial={disableMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: isFocused ? 1 : 0.24, scale: 1 }}
              transition={{
                duration: disableMotion ? 0 : 0.34,
                delay: disableMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {isHighlight && (
                <circle cx={px} cy={py} r={10} fill={tokens.accentSoft} />
              )}
              <circle
                cx={px}
                cy={py}
                r={isHighlight ? 5.5 : 4.5}
                fill={dotColor}
                stroke={tokens.panelBg}
                strokeWidth="1.5"
              />
              <text
                x={placeLeft ? px - 9 : px + 9}
                y={py + 3.5}
                textAnchor={placeLeft ? 'end' : 'start'}
                fill={isHighlight ? tokens.inkPrimary : tokens.inkSecondary}
                stroke={tokens.panelBg}
                strokeWidth="3.5"
                paintOrder="stroke"
                fontSize="10.5"
                fontWeight={isHighlight ? '700' : '600'}
              >
                {item.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {matrix}
      </SlideMorphElement>
    );
  }

  return matrix;
}
