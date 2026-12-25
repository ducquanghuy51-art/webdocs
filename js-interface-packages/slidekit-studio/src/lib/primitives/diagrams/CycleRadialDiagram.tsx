'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { CycleStageItem } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { computeRadialNodes } from './utils';
import { describeSvgArc, polarToCartesian } from '../shared/utils';

export interface CycleRadialDiagramProps {
  /** 3–6 sequential stages arranged clockwise in a geometric loop. */
  stages: CycleStageItem[];
  /** Optional center synthesis headline. */
  centerLabel?: string;
  /** Optional secondary center descriptor. */
  centerSubtitle?: string;
  /** Optional card title. */
  title?: string;
  /** Optional card subtitle. */
  subtitle?: string;
  /** Connects active stage highlight to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based active stage override. */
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
 * Pure-SVG SmartArt Cycle Loop diagram with exact trigonometric node spacing,
 * curved clockwise directional arc arrows, central hub, and StepContext choreography.
 */
export function CycleRadialDiagram({
  stages,
  centerLabel = 'Vòng lặp',
  centerSubtitle,
  title,
  subtitle,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: CycleRadialDiagramProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    stages.forEach((_, idx) => registerStep(idx + 1));
  }, [stepSync, isWithinDeck, stages, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  const viewW = 540;
  const viewH = 228;
  const cx = 148;
  const cy = viewH / 2;
  const orbitR = 74;

  const nodes = useMemo(
    () => computeRadialNodes(stages.length, cx, cy, orbitR, 0),
    [stages.length, cx, cy, orbitR],
  );

  const stepAngle = stages.length > 0 ? 360 / stages.length : 90;
  const arcGap = Math.min(24, stepAngle * 0.28);

  const diagram = (
    <div
      data-testid="cycle-radial-diagram"
      data-primitive="cycle-radial-diagram"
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
            className="text-[11px] tabular-nums shrink-0"
          >
            {stages.length} pha tuần hoàn
          </span>
        </div>
      )}

      <div className="flex-1 min-h-0 flex items-center gap-4">
        {/* Left SVG Radial Ring */}
        <svg
          viewBox={`0 0 296 ${viewH}`}
          className="w-[240px] h-auto shrink-0 block overflow-visible"
          role="img"
          aria-label={title ?? 'Sơ đồ chu trình tuần hoàn'}
        >
          {/* Subtle guide orbit */}
          <circle
            cx={cx}
            cy={cy}
            r={orbitR}
            fill="none"
            stroke={tokens.gridLine}
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Directional arcs between consecutive stages */}
          {nodes.map((node, idx) => {
            const startDeg = node.angleDeg + arcGap;
            const endDeg = node.angleDeg + stepAngle - arcGap;
            const d = describeSvgArc(cx, cy, orbitR, startDeg, endDeg);
            const tip = polarToCartesian(cx, cy, orbitR, endDeg);
            const tangentAngle = endDeg;
            const isHighlighted = hasFocus && effectiveStep - 1 === idx;

            return (
              <g key={`arc-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={isHighlighted ? tokens.accent : tokens.borderStrong}
                  strokeWidth={isHighlighted ? 2.2 : 1.5}
                  strokeLinecap="round"
                />
                <polygon
                  points="0,-3.5 7,0 0,3.5"
                  fill={isHighlighted ? tokens.accent : tokens.borderStrong}
                  transform={`translate(${tip.x}, ${tip.y}) rotate(${tangentAngle})`}
                />
              </g>
            );
          })}

          {/* Center synthesis hub */}
          <circle
            cx={cx}
            cy={cy}
            r={34}
            fill={tokens.panelElevatedBg}
            stroke={tokens.borderStrong}
            strokeWidth="1.2"
          />
          <text
            x={cx}
            y={centerSubtitle ? cy - 2 : cy + 4}
            textAnchor="middle"
            fill={tokens.inkPrimary}
            fontSize="11.5"
            fontWeight="700"
          >
            {centerLabel}
          </text>
          {centerSubtitle && (
            <text
              x={cx}
              y={cy + 12}
              textAnchor="middle"
              fill={tokens.inkMuted}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {centerSubtitle}
            </text>
          )}

          {/* Stage circular nodes */}
          {nodes.map((node, idx) => {
            const stage = stages[idx];
            const isFocused = !hasFocus || effectiveStep - 1 === idx;
            const color = tokens.seriesPalette[idx % tokens.seriesPalette.length];

            return (
              <motion.g
                key={stage.id}
                initial={disableMotion ? false : { scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: isFocused ? 1 : 0.32 }}
                transition={{
                  duration: disableMotion ? 0 : 0.35,
                  delay: disableMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={21}
                  fill={tokens.canvasBg}
                  stroke={isFocused && hasFocus ? tokens.accent : color}
                  strokeWidth={isFocused && hasFocus ? 2.2 : 1.8}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={isFocused && hasFocus ? tokens.accent : color}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {String(idx + 1).padStart(2, '0')}
                </text>
              </motion.g>
            );
          })}
        </svg>

        {/* Right synchronized stage breakdown list */}
        <div className="flex-1 min-w-0 space-y-2">
          {stages.map((stage, idx) => {
            const isFocused = !hasFocus || effectiveStep - 1 === idx;
            const color = tokens.seriesPalette[idx % tokens.seriesPalette.length];
            return (
              <div
                key={stage.id}
                style={{
                  borderColor: hasFocus && isFocused ? tokens.accent : tokens.border,
                  backgroundColor: hasFocus && isFocused ? tokens.accentSoft : 'transparent',
                  borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
                  opacity: isFocused ? 1 : 0.38,
                  transition: 'opacity 180ms ease, background-color 180ms ease',
                }}
                className="px-2.5 py-1.5 border flex items-baseline gap-2.5"
              >
                <span
                  style={{ color, fontFamily: tokens.fontMono }}
                  className="text-[11px] font-bold tabular-nums shrink-0"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div
                    style={{ color: tokens.inkPrimary }}
                    className="text-[12px] font-semibold truncate"
                  >
                    {stage.label}
                  </div>
                  {stage.detail && (
                    <div
                      style={{ color: tokens.inkMuted }}
                      className="text-[10.5px] truncate"
                    >
                      {stage.detail}
                    </div>
                  )}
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
        {diagram}
      </SlideMorphElement>
    );
  }

  return diagram;
}
