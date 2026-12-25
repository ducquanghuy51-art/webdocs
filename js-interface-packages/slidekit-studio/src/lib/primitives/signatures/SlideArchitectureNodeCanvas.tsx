'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideSvgPathDraw } from '../../primitives/animation/SlideSvgPathDraw';
import { SlideMorphElement } from '../../core/motion/SlideMorphElement';
import { useSlideTheme } from '../../core/tokens';
import type { ArchEdgeItem, ArchNodeItem } from './types';
import { layoutArchitectureDag } from './utils';

export interface SlideArchitectureNodeCanvasProps {
  /** Layered distributed-system nodes (`layer: 0..3`). */
  nodes: ArchNodeItem[];
  /** Directed orthogonal Manhattan bus connections between node IDs. */
  edges: ArchEdgeItem[];
  /** Optional tier column headers indexed by layer order (e.g. `['Client', 'Edge', 'Compute', 'Storage']`). */
  layerLabels?: string[];
  /** Optional header title. */
  title?: string;
  /** Optional header subtitle. */
  subtitle?: string;
  /** Enables subtle animated signal pulse beads gliding along active bus edges. Defaults to `true`. */
  showSignalPulses?: boolean;
  /** Connects progressive layer/edge illumination to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Stripe / Linear / CAD-grade Precision System Architecture DAG Canvas
 * with automatic layered column placement, orthogonal Manhattan bus routing via `SlideSvgPathDraw`,
 * haloed protocol tags, and subtle animated signal pulses.
 */
export function SlideArchitectureNodeCanvas({
  nodes,
  edges,
  layerLabels = ['Client', 'Edge', 'Compute', 'Storage'],
  title,
  subtitle,
  showSignalPulses = true,
  stepSync = false,
  activeStep: activeStepProp,
  morphId,
  printMode: printModeProp,
  className = '',
}: SlideArchitectureNodeCanvasProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const theme = useSlideTheme();

  const viewW = 600;
  const viewH = 205;
  const layout = useMemo(
    () => layoutArchitectureDag(nodes, edges, viewW, viewH),
    [nodes, edges],
  );

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    const total = Math.max(1, layout.layerHeaders.length);
    for (let i = 1; i <= total; i += 1) {
      registerStep(i);
    }
  }, [stepSync, isWithinDeck, layout.layerHeaders.length, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasStepControl = effectiveStep > 0 && !effectivePrintMode;

  const canvas = (
    <section
      data-testid="architecture-node-canvas"
      data-primitive="architecture-node-canvas"
      aria-label={title ?? 'Sơ đồ kiến trúc hệ thống phân lớp'}
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.borderStrong,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
        backgroundImage: `radial-gradient(${theme.colors.grid} 1px, transparent 1px)`,
        backgroundSize: '16px 16px',
      }}
      className={`w-full border px-4 py-3 flex flex-col gap-1.5 overflow-hidden ${className}`}
    >
      {(title || subtitle) && (
        <div className="flex items-baseline justify-between gap-3 shrink-0">
          <div className="min-w-0">
            {title && (
              <h3
                style={{ color: theme.colors.textPrimary }}
                className="text-[14px] font-semibold tracking-[-0.01em] truncate"
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p data-text-role="caption" style={{ color: theme.colors.textSecondary }} className="text-[14px] truncate">
                {subtitle}
              </p>
            )}
          </div>
          <span
            style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }}
            className="text-[14px] tabular-nums shrink-0"
          >
            {layout.nodes.length} nodes · {layout.edges.length} buses
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto flex-1 min-h-0 block overflow-visible"
        role="img"
        aria-label={title ?? 'Kiến trúc hệ thống DAG'}
      >
        {/* Subtle vertical tier guide columns & headers */}
        {layout.layerHeaders.map((hdr, idx) => {
          const isLayerActive = !hasStepControl || idx + 1 <= effectiveStep;
          const tierName = layerLabels[idx] ?? `Layer ${hdr.layer}`;
          return (
            <g key={`tier-${hdr.layer}`} opacity={isLayerActive ? 1 : 0.36}>
              <text
                x={hdr.x}
                y={15}
                textAnchor="middle"
                fill={theme.colors.textSecondary}
                fontSize="14"
                fontWeight="600"
                fontFamily={theme.fonts.mono}
              >
                {tierName.toUpperCase()}
              </text>
              <line
                x1={hdr.x}
                y1={22}
                x2={hdr.x}
                y2={viewH - 8}
                stroke={theme.colors.border}
                strokeDasharray="2 4"
                strokeWidth="0.9"
                strokeOpacity={0.55}
              />
            </g>
          );
        })}

        {/* Orthogonal Manhattan Bus Edges + Signal Pulses */}
        {layout.edges.map((edge, idx) => {
          const targetNode = layout.nodes.find((n) => n.id === edge.to);
          const edgeStep = edge.step ?? (targetNode ? targetNode.layer + 1 : idx + 1);
          const isVisible = !hasStepControl || edgeStep <= effectiveStep;
          const strokeColor = edge.dashed ? theme.colors.textSecondary : theme.colors.accent;
          const endPt = edge.waypoints[edge.waypoints.length - 1];

          return (
            <g
              key={edge.id}
              data-arch-edge={edge.id}
              opacity={isVisible ? 1 : 0.22}
              style={{ transition: 'opacity 200ms ease' }}
            >
              <SlideSvgPathDraw
                d={edge.path}
                stroke={strokeColor}
                strokeWidth={1.5}
                strokeDasharray={edge.dashed ? '4 3' : undefined}
                showPenTip={false}
                printMode={disableMotion}
                config={{ durationMs: 520, delayMs: idx * 70 }}
              />

              {/* Crisp right-pointing arrival arrowhead */}
              {endPt && (
                <polygon
                  points="-6,-3 0,0 -6,3"
                  fill={strokeColor}
                  transform={`translate(${endPt.x}, ${endPt.y})`}
                />
              )}

              {/* Animated signal pulse traveling along bus waypoints */}
              {showSignalPulses && !disableMotion && isVisible && edge.waypoints.length >= 2 && (
                <motion.circle
                  r={2.8}
                  fill={theme.colors.accent}
                  initial={{ cx: edge.waypoints[0].x, cy: edge.waypoints[0].y, opacity: 0 }}
                  animate={{
                    cx: edge.waypoints.map((pt) => pt.x),
                    cy: edge.waypoints.map((pt) => pt.y),
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    repeatDelay: 0.7,
                    delay: idx * 0.35,
                    ease: 'linear',
                  }}
                />
              )}

              {edge.label && (
                <text
                  x={edge.labelPos.x}
                  y={edge.labelPos.y}
                  textAnchor="middle"
                  fill={theme.colors.textSecondary}
                  stroke={theme.colors.surface}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontSize="14"
                  fontWeight="600"
                  fontFamily={theme.fonts.mono}
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Architectural Nodes */}
        {layout.nodes.map((node, idx) => {
          const isReached = !hasStepControl || node.layer + 1 <= effectiveStep;
          const isCurrentLayer = hasStepControl && node.layer + 1 === effectiveStep;
          const isHighlighted = isCurrentLayer || (!hasStepControl && Boolean(node.accent));

          return (
            <motion.g
              key={node.id}
              data-arch-node={node.id}
              initial={disableMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: isReached ? 1 : 0.34, y: 0 }}
              transition={{
                duration: disableMotion ? 0 : 0.3,
                delay: disableMotion ? 0 : idx * 0.04,
              }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx={Math.max(3, Math.min(6, theme.radius.md))}
                fill={isHighlighted ? theme.colors.accentSoft : theme.colors.surface}
                stroke={isHighlighted ? theme.colors.accent : theme.colors.borderStrong}
                strokeWidth={isHighlighted ? 1.7 : 1.15}
              />

              {/* Micro port terminals on left & right edge */}
              {node.layer > 0 && (
                <circle
                  cx={node.x}
                  cy={node.y + node.height / 2}
                  r={2.2}
                  fill={theme.colors.surface}
                  stroke={isHighlighted ? theme.colors.accent : theme.colors.borderStrong}
                  strokeWidth="1.2"
                />
              )}
              <circle
                cx={node.x + node.width}
                cy={node.y + node.height / 2}
                r={2.2}
                fill={theme.colors.surface}
                stroke={isHighlighted ? theme.colors.accent : theme.colors.borderStrong}
                strokeWidth="1.2"
              />

              <text
                x={node.x + node.width / 2}
                y={node.y + (node.subtitle ? 19 : 26)}
                textAnchor="middle"
                fill={theme.colors.textPrimary}
                fontSize="14"
                fontWeight="600"
              >
                {node.label}
              </text>
              {node.subtitle && (
                <text
                  x={node.x + node.width / 2}
                  y={node.y + 33}
                  textAnchor="middle"
                  fill={theme.colors.textSecondary}
                  fontSize="14"
                  fontFamily={theme.fonts.mono}
                >
                  {node.subtitle}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </section>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {canvas}
      </SlideMorphElement>
    );
  }

  return canvas;
}
