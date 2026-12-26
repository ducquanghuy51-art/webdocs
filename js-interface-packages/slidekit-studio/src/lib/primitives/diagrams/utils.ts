import type { PrimitiveNativePropsMap, TreeItem } from '@webdocs/domain-visuals/contracts';
import type {
  HierarchyTreeLayout,
  PositionedTreeEdge,
  PositionedTreeNode,
  RadialPositionedNode,
} from './types';
import { type ChartPoint2D, roundCoord, polarToCartesian } from '../shared/utils';

interface TreeMeasureNode {
  node: TreeItem;
  depth: number;
  unitX: number;
  children: TreeMeasureNode[];
}

/**
 * Simplified Reingold–Tilford top-down hierarchy tree layout producing clean,
 * non-overlapping normalized coordinates within `(width, height)`.
 */
export function layoutHierarchyTree(
  root: TreeItem,
  width: number,
  height: number,
  padding: { top?: number; right?: number; bottom?: number; left?: number } = {},
): HierarchyTreeLayout {
  const padTop = padding.top ?? 34;
  const padBottom = padding.bottom ?? 34;
  const padLeft = padding.left ?? 44;
  const padRight = padding.right ?? 44;

  let nextLeafSlot = 0;
  let maxDepth = 0;

  function measure(node: TreeItem, depth: number): TreeMeasureNode {
    if (depth > maxDepth) maxDepth = depth;
    const rawChildren = node.children ?? [];
    if (rawChildren.length === 0) {
      const leafSlot = nextLeafSlot;
      nextLeafSlot += 1;
      return { node, depth, unitX: leafSlot, children: [] };
    }
    const measuredChildren = rawChildren.map((child) => measure(child, depth + 1));
    const firstX = measuredChildren[0].unitX;
    const lastX = measuredChildren[measuredChildren.length - 1].unitX;
    return {
      node,
      depth,
      unitX: (firstX + lastX) / 2,
      children: measuredChildren,
    };
  }

  const measuredRoot = measure(root, 0);
  const leafSpan = Math.max(1, nextLeafSlot - 1);
  const usableW = Math.max(1, width - padLeft - padRight);
  const usableH = Math.max(1, height - padTop - padBottom);

  const nodes: PositionedTreeNode[] = [];
  const edges: PositionedTreeEdge[] = [];

  function project(m: TreeMeasureNode): PositionedTreeNode {
    const x =
      nextLeafSlot <= 1
        ? padLeft + usableW / 2
        : padLeft + (m.unitX / leafSpan) * usableW;
    const y =
      maxDepth === 0
        ? padTop + usableH / 2
        : padTop + (m.depth / maxDepth) * usableH;

    const positioned: PositionedTreeNode = {
      id: m.node.id,
      badge: m.node.badge,
      title: m.node.title,
      detail: m.node.detail,
      emphasis: m.node.emphasis,
      depth: m.depth,
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
    };
    nodes.push(positioned);

    for (const child of m.children) {
      const childPos = project(child);
      edges.push({
        fromId: positioned.id,
        toId: childPos.id,
        x1: positioned.x,
        y1: positioned.y,
        x2: childPos.x,
        y2: childPos.y,
      });
    }
    return positioned;
  }

  project(measuredRoot);
  return { nodes, edges, maxDepth };
}

/**
 * Computes evenly spaced radial coordinates around `(cx, cy)` starting clockwise
 * from `startAngleDeg` (0° = 12 o'clock).
 */
export function computeRadialNodes(
  count: number,
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg = 0,
): RadialPositionedNode[] {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0) return [];
  const stepDeg = 360 / safeCount;
  return Array.from({ length: safeCount }, (_, index) => {
    const angleDeg = startAngleDeg + index * stepDeg;
    const pt = polarToCartesian(cx, cy, radius, angleDeg);
    return {
      index,
      x: Math.round(pt.x * 100) / 100,
      y: Math.round(pt.y * 100) / 100,
      angleDeg,
    };
  });
}

/**
 * Builds an SVG path between two points (`straight`, `curved`, `elbow`, or curly `brace`)
 * plus a clean label anchor point.
 */
export function buildConnectorCurve(
  from: ChartPoint2D,
  to: ChartPoint2D,
  kind: NonNullable<PrimitiveNativePropsMap['slide']['ConnectorAnnotation']['shape']> = 'curved',
  curvature = 0.24,
): { path: string; mid: ChartPoint2D; endAngleDeg: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);

  if (kind === 'straight') {
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const endAngleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    return {
      path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} L ${roundCoord(to.x)} ${roundCoord(to.y)}`,
      mid,
      endAngleDeg,
    };
  }

  if (kind === 'elbow') {
    const midX = from.x + dx * 0.5;
    const mid = { x: midX, y: (from.y + to.y) / 2 };
    const endAngleDeg = dx >= 0 ? 0 : 180;
    return {
      path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} L ${roundCoord(midX)} ${roundCoord(from.y)} L ${roundCoord(midX)} ${roundCoord(to.y)} L ${roundCoord(to.x)} ${roundCoord(to.y)}`,
      mid,
      endAngleDeg,
    };
  }

  if (kind === 'brace') {
    const brace = buildBracePath(from, to, Math.max(10, Math.min(20, len * 0.14)));
    return {
      path: brace.path,
      mid: brace.tip,
      endAngleDeg: 0,
    };
  }

  // Smooth quadratic Bezier curve bent perpendicularly by curvature factor
  const nx = len === 0 ? 0 : -dy / len;
  const ny = len === 0 ? 0 : dx / len;
  const offset = len * curvature;
  const cx = (from.x + to.x) / 2 + nx * offset;
  const cy = (from.y + to.y) / 2 + ny * offset;
  const mid = {
    x: 0.25 * from.x + 0.5 * cx + 0.25 * to.x,
    y: 0.25 * from.y + 0.5 * cy + 0.25 * to.y,
  };
  const endAngleDeg = (Math.atan2(to.y - cy, to.x - cx) * 180) / Math.PI;
  return {
    path: `M ${roundCoord(from.x)} ${roundCoord(from.y)} Q ${roundCoord(cx)} ${roundCoord(cy)} ${roundCoord(to.x)} ${roundCoord(to.y)}`,
    mid,
    endAngleDeg,
  };
}

/**
 * Generates a classic typographic curly brace `{}` spanning from `from` to `to`
 * with its center pointer protruding perpendicular by `depth` pixels.
 */
export function buildBracePath(
  from: ChartPoint2D,
  to: ChartPoint2D,
  depth = 14,
): { path: string; tip: ChartPoint2D } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.max(1e-6, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  // Normal pointing outward
  const nx = -uy;
  const ny = ux;

  const q = len * 0.12;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const tip = { x: midX + nx * depth, y: midY + ny * depth };
  const halfDepth = depth * 0.5;

  const p1 = { x: from.x + ux * q + nx * halfDepth, y: from.y + uy * q + ny * halfDepth };
  const p2 = { x: midX - ux * q + nx * halfDepth, y: midY - uy * q + ny * halfDepth };
  const p3 = { x: midX + ux * q + nx * halfDepth, y: midY + uy * q + ny * halfDepth };
  const p4 = { x: to.x - ux * q + nx * halfDepth, y: to.y - uy * q + ny * halfDepth };

  const cStart = { x: from.x + nx * halfDepth, y: from.y + ny * halfDepth };
  const cMidLeft = { x: midX + nx * halfDepth, y: midY + ny * halfDepth };
  const cEnd = { x: to.x + nx * halfDepth, y: to.y + ny * halfDepth };

  const path = [
    `M ${roundCoord(from.x)} ${roundCoord(from.y)}`,
    `Q ${roundCoord(cStart.x)} ${roundCoord(cStart.y)} ${roundCoord(p1.x)} ${roundCoord(p1.y)}`,
    `L ${roundCoord(p2.x)} ${roundCoord(p2.y)}`,
    `Q ${roundCoord(cMidLeft.x)} ${roundCoord(cMidLeft.y)} ${roundCoord(tip.x)} ${roundCoord(tip.y)}`,
    `Q ${roundCoord(cMidLeft.x)} ${roundCoord(cMidLeft.y)} ${roundCoord(p3.x)} ${roundCoord(p3.y)}`,
    `L ${roundCoord(p4.x)} ${roundCoord(p4.y)}`,
    `Q ${roundCoord(cEnd.x)} ${roundCoord(cEnd.y)} ${roundCoord(to.x)} ${roundCoord(to.y)}`,
  ].join(' ');

  return { path, tip };
}

export interface VennCircleGeometry {
  cx: number;
  cy: number;
  r: number;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'middle' | 'end';
}

/**
 * Computes clean geometric circle centers, radii, and non-overlapping label anchors
 * for 2-set or 3-set analytical Venn diagrams.
 */
export function computeVennLayout(
  setCount: 2 | 3,
  width: number,
  height: number,
): { circles: VennCircleGeometry[]; center: ChartPoint2D } {
  const cx = width / 2;
  const cy = height / 2;

  if (setCount === 2) {
    const r = Math.min(width * 0.2, height * 0.36);
    const offset = r * 0.62;
    return {
      center: { x: cx, y: cy },
      circles: [
        {
          cx: cx - offset,
          cy,
          r,
          labelX: cx - offset - r - 14,
          labelY: cy - 4,
          labelAnchor: 'end',
        },
        {
          cx: cx + offset,
          cy,
          r,
          labelX: cx + offset + r + 14,
          labelY: cy - 4,
          labelAnchor: 'start',
        },
      ],
    };
  }

  const r = Math.min(width * 0.18, height * 0.295);
  const spread = r * 0.66;
  const topY = cy - spread * 0.7;
  const botY = cy + spread * 0.58;
  return {
    center: { x: cx, y: cy + spread * 0.08 },
    circles: [
      {
        cx,
        cy: topY,
        r,
        labelX: cx + r + 18,
        labelY: topY - 12,
        labelAnchor: 'start',
      },
      {
        cx: cx - spread * 0.86,
        cy: botY,
        r,
        labelX: cx - spread * 0.86 - r - 14,
        labelY: botY + 4,
        labelAnchor: 'end',
      },
      {
        cx: cx + spread * 0.86,
        cy: botY,
        r,
        labelX: cx + spread * 0.86 + r + 14,
        labelY: botY + 14,
        labelAnchor: 'start',
      },
    ],
  };
}
