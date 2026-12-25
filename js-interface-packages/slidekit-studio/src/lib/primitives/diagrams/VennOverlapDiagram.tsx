'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import type { VennSetItem } from './types';
import { computeVennLayout } from './utils';

export interface VennOverlapDiagramProps {
  /** 2 or 3 conceptual sets to intersect. */
  sets: VennSetItem[];
  /** Highlighted label placed in the central intersection region. */
  intersectionLabel: string;
  /** Optional subtitle inside the intersection region. */
  intersectionDetail?: string;
  /** Optional card title. */
  title?: string;
  /** Optional card subtitle. */
  subtitle?: string;
  /** Progressively highlights each set and then the central intersection via `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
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
 * Pure-SVG Analytical 2-set / 3-set Venn Diagram with optically calibrated translucency
 * (crisp on both light Editorial/Blueprint and dark Kinetic surfaces) and clean outer labels.
 */
export function VennOverlapDiagram({
  sets,
  intersectionLabel,
  intersectionDetail,
  title,
  subtitle,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: VennOverlapDiagramProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const normalizedSets = sets.slice(0, 3);
  const setCount: 2 | 3 = normalizedSets.length >= 3 ? 3 : 2;

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    // Step 1..N focus each set, Step N+1 focuses the central intersection
    for (let i = 1; i <= normalizedSets.length + 1; i += 1) {
      registerStep(i);
    }
  }, [stepSync, isWithinDeck, normalizedSets.length, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;
  const focusIntersection = hasFocus && effectiveStep > normalizedSets.length;

  const viewW = 540;
  const viewH = 224;
  const layout = useMemo(() => computeVennLayout(setCount, viewW, viewH), [setCount]);

  const diagram = (
    <div
      data-testid="venn-overlap-diagram"
      data-primitive="venn-overlap-diagram"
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
            {setCount}-Set Venn
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto flex-1 min-h-0 block overflow-visible"
        role="img"
        aria-label={title ?? 'Sơ đồ giao thoa Venn'}
      >
        {/* Translucent Circles */}
        {layout.circles.map((circle, idx) => {
          const item = normalizedSets[idx];
          if (!item) return null;
          const color = item.color ?? tokens.seriesPalette[idx % tokens.seriesPalette.length];
          const isSetFocused = !hasFocus || focusIntersection || effectiveStep - 1 === idx;
          const fillAlpha = tokens.isDark ? 0.22 : 0.14;

          const isRightLabel = circle.labelAnchor === 'start';
          const edgeX = isRightLabel ? circle.cx + circle.r * 0.96 : circle.cx - circle.r * 0.96;
          const edgeY = circle.cy + (circle.labelY - circle.cy) * 0.35;
          const leaderEndX = isRightLabel ? circle.labelX - 5 : circle.labelX + 5;

          return (
            <motion.g
              key={item.id}
              initial={disableMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: isSetFocused ? 1 : 0.38, scale: 1 }}
              transition={{
                duration: disableMotion ? 0 : 0.36,
                delay: disableMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <circle
                cx={circle.cx}
                cy={circle.cy}
                r={circle.r}
                fill={color}
                fillOpacity={fillAlpha}
                stroke={color}
                strokeWidth={hasFocus && effectiveStep - 1 === idx ? 2.4 : 1.5}
              />

              <line
                x1={edgeX}
                y1={edgeY}
                x2={leaderEndX}
                y2={circle.labelY - 3}
                stroke={color}
                strokeOpacity={0.55}
                strokeWidth={1}
                strokeDasharray="2 2"
              />

              <text
                x={circle.labelX}
                y={circle.labelY - (item.items && item.items.length > 0 ? 5 : 0)}
                textAnchor={circle.labelAnchor}
                fill={color}
                stroke={tokens.panelBg}
                strokeWidth="3.5"
                paintOrder="stroke"
                fontSize="11.5"
                fontWeight="700"
              >
                {item.label}
              </text>

              {item.items?.slice(0, 2).map((bullet, bIdx) => (
                <text
                  key={`${item.id}-b-${bIdx}`}
                  x={circle.labelX}
                  y={circle.labelY + 10 + bIdx * 13}
                  textAnchor={circle.labelAnchor}
                  fill={tokens.inkSecondary}
                  stroke={tokens.panelBg}
                  strokeWidth="3"
                  paintOrder="stroke"
                  fontSize="9.8"
                >
                  {bullet}
                </text>
              ))}
            </motion.g>
          );
        })}

        {/* Central Intersection Callout */}
        <motion.g
          initial={disableMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: !hasFocus || focusIntersection ? 1 : 0.45, scale: 1 }}
          transition={{ duration: disableMotion ? 0 : 0.36, delay: disableMotion ? 0 : 0.16 }}
        >
          <rect
            x={layout.center.x - 54}
            y={layout.center.y - (intersectionDetail ? 18 : 13)}
            width={108}
            height={intersectionDetail ? 36 : 26}
            rx={6}
            fill={tokens.panelBg}
            fillOpacity={0.94}
            stroke={tokens.accent}
            strokeWidth={focusIntersection ? 1.8 : 1.2}
          />
          <text
            x={layout.center.x}
            y={layout.center.y + (intersectionDetail ? -2 : 4)}
            textAnchor="middle"
            fill={tokens.inkPrimary}
            fontSize="10.8"
            fontWeight="700"
          >
            {intersectionLabel}
          </text>
          {intersectionDetail && (
            <text
              x={layout.center.x}
              y={layout.center.y + 11}
              textAnchor="middle"
              fill={tokens.accent}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {intersectionDetail}
            </text>
          )}
        </motion.g>
      </svg>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {diagram}
      </SlideMorphElement>
    );
  }

  return diagram;
}
