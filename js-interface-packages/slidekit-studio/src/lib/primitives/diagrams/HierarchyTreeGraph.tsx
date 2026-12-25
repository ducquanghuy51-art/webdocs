'use client';

import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SvgPathDraw } from '../../primitives/animation/SvgPathDraw';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { HierarchyTreeNode } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { layoutHierarchyTree } from './utils';

export interface HierarchyTreeGraphProps {
  /** Root node of the hierarchy tree (org chart, AST, taxonomy, or decision tree). */
  root: HierarchyTreeNode;
  /** Optional header title. */
  title?: string;
  /** Optional header subtitle. */
  subtitle?: string;
  /** Edge routing geometry: smooth vertical `'bezier'` or architectural `'orthogonal'` bus. Defaults to `'bezier'`. */
  edgeStyle?: 'bezier' | 'orthogonal';
  /** Connects level-by-level reveal (`Step 1` -> root, `Step 2` -> depth <= 1, etc.) to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based depth focus step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'blueprint'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces full static render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Pure-SVG PowerPoint SmartArt & CS Hierarchy Tree powered by a simplified Reingold–Tilford
 * layout engine and `SvgPathDraw` connector animation.
 */
export function HierarchyTreeGraph({
  root,
  title,
  subtitle,
  edgeStyle = 'bezier',
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'blueprint',
  morphId,
  printMode: printModeProp,
  className = '',
}: HierarchyTreeGraphProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'blueprint');

  const viewW = 540;
  const viewH = 228;
  const nodeW = 104;
  const nodeH = 38;

  const layout = useMemo(
    () =>
      layoutHierarchyTree(root, viewW, viewH, {
        top: 26,
        bottom: 26,
        left: 60,
        right: 60,
      }),
    [root],
  );

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    for (let d = 0; d <= layout.maxDepth; d += 1) {
      registerStep(d + 1);
    }
  }, [stepSync, isWithinDeck, layout.maxDepth, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;
  const hasDepthFocus = effectiveStep > 0 && !effectivePrintMode;

  const nodeDepthMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const node of layout.nodes) {
      map.set(node.id, node.depth);
    }
    return map;
  }, [layout.nodes]);

  const chart = (
    <div
      data-testid="hierarchy-tree-graph"
      data-primitive="hierarchy-tree-graph"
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
            {layout.nodes.length} nodes · {layout.maxDepth + 1} tầng
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto flex-1 min-h-0 block overflow-visible"
        role="img"
        aria-label={title ?? 'Sơ đồ cây phân cấp'}
      >
        {/* Tree Edges */}
        {layout.edges.map((edge, idx) => {
          const targetDepth = nodeDepthMap.get(edge.toId) ?? 1;
          const visible = !hasDepthFocus || targetDepth < effectiveStep;
          const yStart = edge.y1 + nodeH / 2;
          const yEnd = edge.y2 - nodeH / 2;
          const midY = (yStart + yEnd) / 2;
          const d =
            edgeStyle === 'orthogonal'
              ? `M ${edge.x1} ${yStart} L ${edge.x1} ${midY} L ${edge.x2} ${midY} L ${edge.x2} ${yEnd}`
              : `M ${edge.x1} ${yStart} C ${edge.x1} ${midY}, ${edge.x2} ${midY}, ${edge.x2} ${yEnd}`;

          return (
            <g
              key={`${edge.fromId}-${edge.toId}`}
              opacity={visible ? 1 : 0.16}
              style={{ transition: 'opacity 200ms ease' }}
            >
              <SvgPathDraw
                d={d}
                stroke={tokens.borderStrong}
                strokeWidth={1.5}
                showPenTip={false}
                printMode={disableMotion}
                config={{ durationMs: 520, delayMs: idx * 55 }}
              />
            </g>
          );
        })}

        {/* Tree Nodes */}
        {layout.nodes.map((node, idx) => {
          const isRoot = node.depth === 0;
          const isAccent = Boolean(node.accent) || isRoot;
          const isVisible = !hasDepthFocus || node.depth < effectiveStep;
          const isCurrentLayer = hasDepthFocus && node.depth === effectiveStep - 1;
          const fill = isAccent
            ? tokens.accentSoft
            : isCurrentLayer
              ? tokens.panelElevatedBg
              : tokens.canvasBg;
          const stroke = isAccent || isCurrentLayer ? tokens.accent : tokens.borderStrong;

          return (
            <motion.g
              key={node.id}
              data-tree-node={node.id}
              initial={disableMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: isVisible ? 1 : 0.22, scale: 1 }}
              transition={{
                duration: disableMotion ? 0 : 0.32,
                delay: disableMotion ? 0 : idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <rect
                x={node.x - nodeW / 2}
                y={node.y - nodeH / 2}
                width={nodeW}
                height={nodeH}
                rx={Math.max(4, tokens.radiusPx - 2)}
                fill={fill}
                stroke={stroke}
                strokeWidth={isAccent || isCurrentLayer ? 1.5 : 1.1}
              />
              <text
                x={node.x}
                y={node.subtitle ? node.y - 3 : node.y + 4}
                textAnchor="middle"
                fill={tokens.inkPrimary}
                fontSize="11"
                fontWeight="600"
              >
                {node.label}
              </text>
              {node.subtitle && (
                <text
                  x={node.x}
                  y={node.y + 11}
                  textAnchor="middle"
                  fill={isAccent ? tokens.accent : tokens.inkMuted}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.subtitle}
                </text>
              )}
            </motion.g>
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
