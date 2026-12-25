'use client';

import { useEffect, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SvgPathDraw } from '../../primitives/animation/SvgPathDraw';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { ConnectorAnnotationItem } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { buildConnectorCurve } from './utils';

export interface ConnectorAnnotationProps {
  /** Vector callout arrows, orthogonal connectors, or curly braces `{}` defined in `viewBox` coordinates. */
  annotations: ConnectorAnnotationItem[];
  /** Logical SVG coordinate width. Defaults to `540`. */
  width?: number;
  /** Logical SVG coordinate height. Defaults to `220`. */
  height?: number;
  /** Optional underlying diagram, formula, or visual content annotated by the overlay. */
  children?: ReactNode;
  /** Connects annotation reveal to `StepContext` via each item's `step` (or index + 1). Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'blueprint'`. */
  surface?: PrimitiveSurface;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Precision Keynote Callout & PowerPoint Vector Connector overlay supporting straight, curved,
 * elbow arrows, and typographic curly braces (`{}`) animated with `SvgPathDraw`.
 */
export function ConnectorAnnotation({
  annotations,
  width = 540,
  height = 220,
  children,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'blueprint',
  printMode: printModeProp,
  className = '',
}: ConnectorAnnotationProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'blueprint');

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    annotations.forEach((ann, idx) => registerStep(ann.step ?? idx + 1));
  }, [stepSync, isWithinDeck, annotations, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasFocus = effectiveStep > 0 && !effectivePrintMode;

  return (
    <div
      data-testid="connector-annotation"
      data-primitive="connector-annotation"
      data-surface={tokens.surface}
      style={{
        fontFamily: tokens.fontBody,
      }}
      className={`relative w-full ${className}`}
    >
      {children}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`${
          children ? 'pointer-events-none absolute inset-0 w-full h-full' : 'w-full h-auto block'
        } overflow-visible`}
        role="img"
        aria-label="Hệ mũi tên và ngoặc chú thích vector"
      >
        {annotations.map((ann, idx) => {
          const itemStep = ann.step ?? idx + 1;
          const isVisible = !hasFocus || itemStep <= effectiveStep;
          const kind = ann.kind ?? 'curved';
          const color = ann.color ?? tokens.accent;
          const geom = buildConnectorCurve(ann.from, ann.to, kind);
          const showArrow = ann.arrowEnd ?? kind !== 'brace';
          const showDot = ann.dotStart ?? kind !== 'brace';

          const labelAnchorPt =
            ann.labelPosition === 'start'
              ? ann.from
              : ann.labelPosition === 'end'
                ? ann.to
                : geom.mid;

          const dx = ann.to.x - ann.from.x;
          const dy = ann.to.y - ann.from.y;
          const segLen = Math.max(1e-6, Math.hypot(dx, dy));
          const nx = -dy / segLen;
          const ny = dx / segLen;

          const labelX =
            kind === 'brace' ? labelAnchorPt.x + nx * 13 : labelAnchorPt.x;
          const labelY =
            kind === 'brace'
              ? labelAnchorPt.y + ny * 13 + (ny >= 0 ? 4 : -2)
              : labelAnchorPt.y - 7;

          return (
            <g
              key={ann.id}
              data-annotation-id={ann.id}
              opacity={isVisible ? 1 : 0.34}
              style={{ transition: 'opacity 200ms ease' }}
            >
              <SvgPathDraw
                d={geom.path}
                stroke={color}
                strokeWidth={1.75}
                showPenTip={false}
                printMode={disableMotion}
                config={{ durationMs: 540, delayMs: idx * 90 }}
              />

              {showDot && (
                <circle
                  cx={ann.from.x}
                  cy={ann.from.y}
                  r={3.5}
                  fill={color}
                  stroke={tokens.panelBg}
                  strokeWidth="1.2"
                />
              )}

              {showArrow && (
                <polygon
                  points="-7,-3.5 0,0 -7,3.5"
                  fill={color}
                  transform={`translate(${ann.to.x}, ${ann.to.y}) rotate(${geom.endAngleDeg})`}
                />
              )}

              {ann.label && (
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  fill={color}
                  stroke={tokens.panelBg}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {ann.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
