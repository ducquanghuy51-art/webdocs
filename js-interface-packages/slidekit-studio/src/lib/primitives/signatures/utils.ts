import type {
  ArchEdgeItem,
  ArchNodeItem,
  ArchitectureDagLayout,
  BentoCellGeometry,
  BentoLayoutPreset,
  PositionedArchEdge,
  PositionedArchNode,
} from './types';
import { roundCoord } from '../shared/utils';

/**
 * Resolves 12-column Bento grid `(colSpan, rowSpan)` geometry for each tile
 * so layouts always pack cleanly on `1280×720` with zero ragged holes.
 */
export function resolveBentoCellSpans(
  preset: BentoLayoutPreset,
  itemCount: number,
): BentoCellGeometry[] {
  const safeCount = Math.max(0, itemCount);
  if (safeCount === 0) return [];

  if (preset === 'hero-left') {
    return Array.from({ length: safeCount }, (_, idx) => {
      if (idx === 0) return { colSpan: 7, rowSpan: 2 };
      if (idx === 1) return { colSpan: 5, rowSpan: 1 };
      if (idx === 2) return { colSpan: 5, rowSpan: 1 };
      return { colSpan: 6, rowSpan: 1 };
    });
  }

  if (preset === 'top-banner') {
    return Array.from({ length: safeCount }, (_, idx) => {
      if (idx === 0) return { colSpan: 12, rowSpan: 1 };
      const rem = Math.max(1, safeCount - 1);
      const colSpan = rem <= 2 ? 6 : rem === 3 ? 4 : 3;
      return { colSpan, rowSpan: 1 };
    });
  }

  if (preset === 'four-quad') {
    return Array.from({ length: safeCount }, () => ({ colSpan: 6, rowSpan: 1 }));
  }

  // 'asymmetric-5' (3 top + 2 asymmetric bottom)
  return Array.from({ length: safeCount }, (_, idx) => {
    if (idx === 0) return { colSpan: 5, rowSpan: 1 };
    if (idx === 1) return { colSpan: 4, rowSpan: 1 };
    if (idx === 2) return { colSpan: 3, rowSpan: 1 };
    if (idx === 3) return { colSpan: 7, rowSpan: 1 };
    return { colSpan: 5, rowSpan: 1 };
  });
}

/**
 * Computes layered left-to-right node boxes and orthogonal Manhattan bus paths
 * for `SlideArchitectureNodeCanvas`, staggering parallel bus lanes to prevent overlaps.
 */
export function layoutArchitectureDag(
  nodes: readonly ArchNodeItem[],
  edges: readonly ArchEdgeItem[],
  width: number,
  height: number,
): ArchitectureDagLayout {
  if (nodes.length === 0) {
    return { nodes: [], edges: [], layerHeaders: [] };
  }

  const layerMap = new Map<number, ArchNodeItem[]>();
  for (const node of nodes) {
    const list = layerMap.get(node.layer) ?? [];
    list.push(node);
    layerMap.set(node.layer, list);
  }
  const sortedLayers = Array.from(layerMap.keys()).sort((a, b) => a - b);
  const layerCount = sortedLayers.length;

  const padX = 24;
  const padTop = 34;
  const padBottom = 18;
  const usableW = Math.max(120, width - padX * 2);
  const usableH = Math.max(80, height - padTop - padBottom);

  const nodeW = Math.min(118, Math.max(88, (usableW / Math.max(1, layerCount)) * 0.64));
  const nodeH = 44;

  const positionedNodes: PositionedArchNode[] = [];
  const nodeLookup = new Map<string, PositionedArchNode>();
  const layerHeaders: Array<{ layer: number; x: number }> = [];

  sortedLayers.forEach((layer, colIdx) => {
    const colNodes = layerMap.get(layer) ?? [];
    const colCenterX =
      layerCount === 1
        ? padX + usableW / 2
        : padX + nodeW / 2 + (colIdx / (layerCount - 1)) * (usableW - nodeW);
    layerHeaders.push({ layer, x: Math.round(colCenterX * 100) / 100 });

    const rowSpan = usableH / Math.max(1, colNodes.length);
    colNodes.forEach((item, rowIdx) => {
      const cy = padTop + rowSpan * (rowIdx + 0.5);
      const positioned: PositionedArchNode = {
        ...item,
        x: Math.round((colCenterX - nodeW / 2) * 100) / 100,
        y: Math.round((cy - nodeH / 2) * 100) / 100,
        width: Math.round(nodeW * 100) / 100,
        height: nodeH,
      };
      positionedNodes.push(positioned);
      nodeLookup.set(item.id, positioned);
    });
  });

  const positionedEdges: PositionedArchEdge[] = [];
  edges.forEach((edge, idx) => {
    const fromNode = nodeLookup.get(edge.from);
    const toNode = nodeLookup.get(edge.to);
    if (!fromNode || !toNode) return;

    const x1 = fromNode.x + fromNode.width;
    const y1 = fromNode.y + fromNode.height / 2;
    const x2 = toNode.x;
    const y2 = toNode.y + toNode.height / 2;

    // Slight lane stagger so concurrent vertical segments remain crisp and distinct
    const laneShift = ((idx % 3) - 1) * 7;
    const midX = Math.round(((x1 + x2) / 2 + laneShift) * 100) / 100;

    const waypoints =
      Math.abs(y1 - y2) < 1
        ? [
            { x: x1, y: y1 },
            { x: x2, y: y2 },
          ]
        : [
            { x: x1, y: y1 },
            { x: midX, y: y1 },
            { x: midX, y: y2 },
            { x: x2, y: y2 },
          ];

    const path = waypoints
      .map((pt, pIdx) => `${pIdx === 0 ? 'M' : 'L'} ${roundCoord(pt.x)} ${roundCoord(pt.y)}`)
      .join(' ');

    const labelPos =
      Math.abs(y1 - y2) < 1
        ? { x: (x1 + x2) / 2, y: y1 - 7 }
        : { x: midX, y: (y1 + y2) / 2 - 4 };

    positionedEdges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      label: edge.label,
      dashed: edge.dashed,
      step: edge.step,
      path,
      waypoints,
      labelPos,
    });
  });

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    layerHeaders,
  };
}
