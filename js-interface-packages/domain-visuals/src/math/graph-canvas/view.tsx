import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { computeLabelPillWidth, trimEndpoint } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { GraphCanvasViewProps } from './types.js';

/**
 * Pure SVG node-link graph diagram with optional edge weights and highlights.
 */
export const GraphCanvasView: FC<GraphCanvasViewProps> = ({
  nodes,
  edges,
  theme,
  edition,
  progress,
  width = 520,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'gc'}-arrow-${reactId}`;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Graph canvas"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>
      {edges.map((edge, idx) => {
        const a = byId.get(edge.from);
        const b = byId.get(edge.to);
        if (!a || !b) return null;
        const stroke = edge.highlight ? t.colors.highlight : t.colors.axis;
        const seg = trimEndpoint(a, b, 19, edge.directed ? 21 : 19);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = -dy / dist;
        const ny = dx / dist;
        const mx = (a.x + b.x) / 2 + nx * 10;
        const my = (a.y + b.y) / 2 + ny * 10;
        const weightStr = edge.weight !== undefined ? String(edge.weight) : '';
        const pillW = weightStr ? computeLabelPillWidth(weightStr, 11, 14) : 0;
        return (
          <g key={`gedge-${idx}`} opacity={0.25 + 0.75 * p}>
            <line
              x1={seg.start.x}
              y1={seg.start.y}
              x2={seg.end.x}
              y2={seg.end.y}
              stroke={stroke}
              strokeWidth={edge.highlight ? 3 : 1.9}
              strokeLinecap="round"
              markerEnd={edge.directed ? `url(#${arrowId})` : undefined}
            />
            {weightStr ? (
              <g>
                <rect
                  x={mx - pillW / 2}
                  y={my - 10}
                  width={pillW}
                  height={20}
                  rx={6}
                  fill={t.colors.background}
                  stroke={edge.highlight ? t.colors.highlight : t.colors.grid}
                  strokeWidth={1}
                />
                <SvgMathLabel
                  x={mx}
                  y={my}
                  text={weightStr}
                  fill={edge.highlight ? t.colors.highlight : t.colors.textSecondary}
                  fontSize={11.5}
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
      {nodes.map((node) => (
        <g key={`gnode-${node.id}`}>
          <circle
            cx={node.x}
            cy={node.y}
            r={18}
            fill={node.highlight ? t.colors.accent : t.colors.surface}
            stroke={node.highlight ? t.colors.accent : t.colors.axis}
            strokeWidth={2}
          />
          <SvgMathLabel
            x={node.x}
            y={node.y}
            text={node.label ?? node.id}
            fill={node.highlight ? t.colors.textOnAccent : t.colors.textPrimary}
            fontSize={13}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
          />
        </g>
      ))}
    </SvgFrame>
  );
};
