import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { computeLabelPillWidth, trimEndpoint } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { ProbabilityTreeNode, ProbabilityTreeViewProps } from './types.js';

/** Cây xác suất phân nhánh hiển thị xác suất điều kiện trên nhánh và kết cục ở nút lá. */
export const ProbabilityTreeView: FC<ProbabilityTreeViewProps> = ({
  root = { id: 'root', label: 'Ω', children: [] },
  theme,
  edition,
  progress,
  width = 560,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padL = 56;
  const padR = 84;
  const padT = title ? 56 : 28;
  const padB = 28;

  type PlacedNode = {
    readonly node: ProbabilityTreeNode;
    readonly depth: number;
    readonly x: number;
    readonly y: number;
    readonly parent?: PlacedNode;
  };

  const countLeaves = (n: ProbabilityTreeNode): number =>
    !n.children || n.children.length === 0
      ? 1
      : n.children.reduce((acc, c) => acc + countLeaves(c), 0);

  const getMaxDepth = (n: ProbabilityTreeNode, d = 0): number =>
    !n.children || n.children.length === 0
      ? d
      : Math.max(...n.children.map((c) => getMaxDepth(c, d + 1)));

  const totalLeaves = Math.max(1, countLeaves(root));
  const maxDepth = Math.max(1, getMaxDepth(root));
  const innerW = Math.max(120, width - padL - padR);
  const innerH = Math.max(100, height - padT - padB);

  const placed: PlacedNode[] = [];
  let leafIdx = 0;

  const place = (
    node: ProbabilityTreeNode,
    depth: number,
    parent?: PlacedNode,
  ): PlacedNode => {
    const x = padL + (depth / maxDepth) * innerW;
    if (!node.children || node.children.length === 0) {
      const y =
        totalLeaves === 1
          ? padT + innerH / 2
          : padT + (leafIdx / (totalLeaves - 1)) * innerH;
      leafIdx += 1;
      const item: PlacedNode = { node, depth, x, y, parent };
      placed.push(item);
      return item;
    }
    const childrenPlaced = node.children.map((c) => place(c, depth + 1));
    const y =
      childrenPlaced.reduce((sum, c) => sum + c.y, 0) / childrenPlaced.length;
    const item: PlacedNode = { node, depth, x, y, parent };
    for (const c of childrenPlaced) {
      placed.push({ ...c, parent: item });
    }
    if (depth === 0) placed.push(item);
    return item;
  };

  const dedup = new Map<string, PlacedNode>();
  place(root, 0);
  for (const item of placed) {
    const prev = dedup.get(item.node.id);
    if (!prev || item.parent) dedup.set(item.node.id, item);
  }
  const nodes = Array.from(dedup.values());

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Probability tree diagram"
      className={className}
    >
      {nodes
        .filter((n) => n.parent)
        .map((n, idx) => {
          const par = n.parent!;
          const stageOpacity = Math.max(
            0,
            Math.min(1, p * (maxDepth + 0.5) - (n.depth - 1)),
          );
          const color = n.node.highlight ? t.colors.highlight : t.colors.secondary;
          const rPar = par.depth === 0 ? 15 : 13;
          const rNode = 13;
          const seg = trimEndpoint(par, n, rPar, rNode);
          const mx = (seg.start.x + seg.end.x) / 2;
          const my = (seg.start.y + seg.end.y) / 2;
          const pillW = n.node.probability ? computeLabelPillWidth(n.node.probability, 11, 16) : 0;
          return (
            <g key={`edge-${n.node.id}-${idx}`} opacity={stageOpacity}>
              <line
                x1={seg.start.x}
                y1={seg.start.y}
                x2={seg.end.x}
                y2={seg.end.y}
                stroke={color}
                strokeWidth={n.node.highlight ? 2.6 : 1.8}
                strokeLinecap="round"
              />
              {n.node.probability ? (
                <g>
                  <rect
                    x={mx - pillW / 2}
                    y={my - 10}
                    width={pillW}
                    height={20}
                    rx={5}
                    fill={t.colors.background}
                    stroke={color}
                    strokeWidth={1}
                  />
                  <SvgMathLabel
                    x={mx}
                    y={my}
                    text={n.node.probability}
                    fill={color}
                    fontSize={11}
                    fontWeight={700}
                    dominantBaseline="middle"
                    latexMode={latexMode}
                    haloColor={t.colors.background}
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      {nodes.map((n) => {
        const isRoot = n.depth === 0;
        const isLeaf = !n.node.children || n.node.children.length === 0;
        const color = n.node.highlight ? t.colors.highlight : isRoot ? t.colors.accent : t.colors.textPrimary;
        return (
          <g key={`node-${n.node.id}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r={isRoot ? 14 : 12}
              fill={n.node.highlight ? t.colors.highlight : t.colors.surface}
              stroke={color}
              strokeWidth={2}
            />
            <SvgMathLabel
              x={isLeaf ? n.x + 18 : n.x}
              y={n.y}
              text={n.node.label}
              textAnchor={isLeaf ? 'start' : 'middle'}
              dominantBaseline="middle"
              fill={isLeaf ? color : n.node.highlight ? t.colors.textOnAccent : color}
              fontSize={12}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={isLeaf ? t.colors.background : undefined}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};
