'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { DiagramFigure, DiagramPart, ItemText, cellStyle, isLit } from './DiagramFigure';
import { layoutHierarchyTree } from './utils';

export type SlideHierarchyTreeGraphProps = CorePrimitiveProps<'slide', 'HierarchyTreeGraph'>;

/** Bề ngang một lá trong hệ tọa độ của đường nối; bề ngang thật theo chỗ đặt. */
const SLOT = 100;
const NODE_HEIGHT = 74;
const LEVEL_HEIGHT = 112;

/** Cây phân cấp: ô chữ đặt theo phần trăm bề ngang nên chữ không bị thu nhỏ theo hình. Mỗi bước mở một tầng. */
export function SlideHierarchyTreeGraph({ root, edgeStyle = 'bezier', ...frame }: SlideHierarchyTreeGraphProps) {
  const { maxDepth } = layoutHierarchyTree(root, 1, 1);
  const leaves = countLeaves(root);
  const width = leaves * SLOT;
  const height = maxDepth * LEVEL_HEIGHT + NODE_HEIGHT;
  const { nodes, edges } = layoutHierarchyTree(root, width, height, {
    top: NODE_HEIGHT / 2,
    bottom: NODE_HEIGHT / 2,
    left: SLOT / 2,
    right: SLOT / 2,
  });
  const depthOf = new Map(nodes.map((node) => [node.id, node.depth]));

  return (
    <DiagramFigure {...frame} name="slide-hierarchy-tree-graph" total={maxDepth + 1}>
      {(stage) => {
        const { colors, spacing } = stage.theme;
        return (
          <div className="relative w-full" style={{ height }}>
            <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
              {edges.map((edge) => {
                const from = edge.y1 + NODE_HEIGHT / 2;
                const to = edge.y2 - NODE_HEIGHT / 2;
                const mid = (from + to) / 2;
                const d =
                  edgeStyle === 'orthogonal'
                    ? `M ${edge.x1} ${from} V ${mid} H ${edge.x2} V ${to}`
                    : `M ${edge.x1} ${from} C ${edge.x1} ${mid}, ${edge.x2} ${mid}, ${edge.x2} ${to}`;
                return (
                  <path
                    key={`${edge.fromId}-${edge.toId}`}
                    d={d}
                    fill="none"
                    stroke={colors.borderStrong}
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                    opacity={stage.stateOf(depthOf.get(edge.toId) ?? 0) === 'upcoming' ? 0.2 : 1}
                  />
                );
              })}
            </svg>
            {nodes.map((node, index) => {
              const state = stage.stateOf(node.depth);
              return (
                <div
                  key={node.id}
                  data-tree-node={node.id}
                  className="absolute -translate-x-1/2"
                  style={{ left: `${(node.x / width) * 100}%`, top: node.y - NODE_HEIGHT / 2, width: `calc(${100 / leaves}% - ${spacing[8]}px)`, height: NODE_HEIGHT }}
                >
                  <DiagramPart
                    stage={stage}
                    state={state}
                    index={index}
                    className="h-full flex flex-col items-center justify-center text-center overflow-hidden"
                    style={{ ...cellStyle(stage, isLit(state, node.emphasis)), padding: spacing[4] }}
                  >
                    <ItemText stage={stage} badge={node.badge} title={node.title} detail={node.detail} />
                  </DiagramPart>
                </div>
              );
            })}
          </div>
        );
      }}
    </DiagramFigure>
  );
}

function countLeaves(node: SlideHierarchyTreeGraphProps['root']): number {
  return node.children?.length ? node.children.reduce((sum, child) => sum + countLeaves(child), 0) : 1;
}
