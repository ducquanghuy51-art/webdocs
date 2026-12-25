import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { HeatmapMatrixViewProps } from './types.js';

/** Bản đồ nhiệt ma trận 2D biểu diễn cường độ giá trị theo màu sắc và số liệu trong ô. */
export const HeatmapMatrixView: FC<HeatmapMatrixViewProps> = ({
  rowLabels = [],
  columnLabels = [],
  values = [],
  min,
  max,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 360,
  title,
  className,
  idPrefix,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `${idPrefix ?? 'hm'}-grad-${reactId}`;
  const padL = 86;
  const barW = 14;
  const padR = 64;
  const padT = title ? 64 : 38;
  const padB = 24;
  const nR = Math.max(1, rowLabels.length);
  const nC = Math.max(1, columnLabels.length);
  const cellW = (width - padL - padR) / nC;
  const cellH = (height - padT - padB) / nR;
  const flat = values.flat();
  const lo = min ?? (flat.length ? Math.min(...flat) : 0);
  const hi = max ?? (flat.length ? Math.max(...flat) : 1);
  const span = hi - lo || 1;
  const barX = width - padR + 14;
  const barH = height - padT - padB;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Heatmap matrix"
      className={className}
      medium={medium}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={t.primary} stopOpacity="0.12" />
          <stop offset="100%" stopColor={t.primary} stopOpacity="0.90" />
        </linearGradient>
      </defs>
      {columnLabels.map((col, ci) => (
        <text
          key={`hm-c-${ci}`}
          x={padL + (ci + 0.5) * cellW}
          y={padT - 10}
          textAnchor="middle"
          fill={t.muted}
          fontSize={11.5}
          fontWeight={700}
        >
          {col}
        </text>
      ))}
      {rowLabels.map((row, ri) => (
        <g key={`hm-r-${ri}`}>
          <text
            x={padL - 10}
            y={padT + (ri + 0.5) * cellH + 4}
            textAnchor="end"
            fill={t.muted}
            fontSize={11.5}
            fontWeight={700}
          >
            {row}
          </text>
          {columnLabels.map((_, ci) => {
            const val = values[ri]?.[ci] ?? 0;
            const norm = Math.max(0, Math.min(1, (val - lo) / span));
            const opacity = (0.12 + norm * 0.78) * p;
            const x = padL + ci * cellW + 2;
            const y = padT + ri * cellH + 2;
            const textColor =
              t.mode === 'dark'
                ? norm > 0.65
                  ? t.canvas
                  : t.ink
                : norm > 0.52
                  ? t.canvas
                  : t.ink;
            return (
              <g key={`hm-cell-${ri}-${ci}`}>
                <rect
                  x={x}
                  y={y}
                  width={Math.max(4, cellW - 4)}
                  height={Math.max(4, cellH - 4)}
                  rx={6}
                  fill={t.primary}
                  fillOpacity={opacity}
                  stroke={t.grid}
                />
                <text
                  x={padL + (ci + 0.5) * cellW}
                  y={padT + (ri + 0.5) * cellH + 4}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={12}
                  fontWeight={700}
                  fontFamily={t.fontMono}
                >
                  {formatScientificText(fmtNum(val, 2))}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Colorbar */}
      <g>
        <rect x={barX} y={padT + 2} width={barW} height={Math.max(20, barH - 4)} rx={4} fill={`url(#${gradId})`} stroke={t.grid} strokeWidth={0.8} />
        <text x={barX + barW + 6} y={padT + 10} fill={t.muted} fontSize={10} fontFamily={t.fontMono}>
          {formatScientificText(fmtNum(hi, 1))}
        </text>
        <text x={barX + barW + 6} y={height - padB - 4} fill={t.muted} fontSize={10} fontFamily={t.fontMono}>
          {formatScientificText(fmtNum(lo, 1))}
        </text>
      </g>
    </SvgFrame>
  );
};
