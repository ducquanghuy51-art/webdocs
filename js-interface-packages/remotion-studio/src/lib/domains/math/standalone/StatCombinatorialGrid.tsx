import React from 'react';
import {
  interpolate} from 'remotion';
import {
  computePolylineLength,
  MotionTimingProps,
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface GridCellHighlight {
  row: number;
  col: number;
  color?: string;
  label?: string;
  delayFrames?: number;
}

export interface GridLatticePath extends MotionTimingProps {
  id?: string;
  /** Lattice vertex coordinates [col, row] in [0..cols] x [0..rows] */
  points: Array<[number, number]>;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  showVertices?: boolean;
  showArrow?: boolean;
  label?: string;
}

export interface StatCombinatorialGridProps extends MotionTimingProps {
  rows: number;
  cols: number;
  origin?: 'bottom-left' | 'top-left';
  checkerboard?: boolean;
  highlightedCells?: GridCellHighlight[];
  paths?: GridLatticePath[];
  showCoordinates?: boolean;
  cellSize?: number;
  width?: number;
  height?: number;
  staggerFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const StatCombinatorialGrid: React.FC<StatCombinatorialGridProps> = ({
  rows,
  cols,
  origin = 'bottom-left',
  checkerboard = false,
  highlightedCells = [],
  paths = [],
  showCoordinates = true,
  cellSize,
  width = 860,
  height = 640,
  delayFrames = 0,
  durationFrames = 26,
  staggerFrames = 3,
  ariaLabel = 'Combinatorial lattice grid',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const safeRows = Math.max(1, Math.round(rows));
  const safeCols = Math.max(1, Math.round(cols));

  const padLeft = showCoordinates ? 76 : 40;
  const padRight = 40;
  const padTop = 40;
  const padBottom = showCoordinates ? 72 : 40;

  const availW = Math.max(100, width - padLeft - padRight);
  const availH = Math.max(100, height - padTop - padBottom);
  const resolvedCell = cellSize ?? Math.min(availW / safeCols, availH / safeRows);

  const gridW = resolvedCell * safeCols;
  const gridH = resolvedCell * safeRows;
  const startX = padLeft + (availW - gridW) / 2;
  const startY = padTop + (availH - gridH) / 2;

  const localFrame = frame - delayFrames;
  const baseProgress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const vertexToSvg = (colCoord: number, rowCoord: number): Point2D => ({
    x: startX + colCoord * resolvedCell,
    y:
      origin === 'bottom-left'
        ? startY + gridH - rowCoord * resolvedCell
        : startY + rowCoord * resolvedCell,
  });

  const cellTopLeftSvg = (row: number, col: number): Point2D => ({
    x: startX + col * resolvedCell,
    y:
      origin === 'bottom-left'
        ? startY + gridH - (row + 1) * resolvedCell
        : startY + row * resolvedCell,
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Checkerboard or base cells */}
      <g opacity={baseProgress}>
        {Array.from({length: safeRows}).map((_, r) =>
          Array.from({length: safeCols}).map((__, c) => {
            const tl = cellTopLeftSvg(r, c);
            const isDarkCell = checkerboard && (r + c) % 2 === 1;
            return (
              <rect
                key={`cell-${r}-${c}`}
                x={tl.x}
                y={tl.y}
                width={resolvedCell}
                height={resolvedCell}
                fill={isDarkCell ? theme.colors.surfaceElevated : theme.colors.surface}
                fillOpacity={isDarkCell ? 0.9 : 0.45}
              />
            );
          })
        )}
      </g>

      {/* Highlighted cells */}
      {highlightedCells.map((hc, idx) => {
        if (hc.row < 0 || hc.row >= safeRows || hc.col < 0 || hc.col >= safeCols) {
          return null;
        }
        const cellDelay = hc.delayFrames ?? durationFrames * 0.4 + idx * staggerFrames;
        const op = interpolate(localFrame - cellDelay, [0, 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (op <= 0.01) {
          return null;
        }
        const tl = cellTopLeftSvg(hc.row, hc.col);
        const fillCol = hc.color ?? theme.colors.accent;
        return (
          <g key={`hc-${hc.row}-${hc.col}-${idx}`} opacity={op}>
            <rect
              x={tl.x + 2}
              y={tl.y + 2}
              width={Math.max(2, resolvedCell - 4)}
              height={Math.max(2, resolvedCell - 4)}
              rx={4}
              fill={fillCol}
              fillOpacity={0.34}
              stroke={fillCol}
              strokeWidth={2}
            />
            {hc.label && (
              <SvgLatex
                latex={hc.label}
                x={tl.x + resolvedCell / 2}
                y={tl.y + resolvedCell / 2}
                fontSize={Math.max(16, Math.min(26, resolvedCell * 0.42))}
                color={theme.colors.textPrimary}
                halo
              />
            )}
          </g>
        );
      })}

      {/* Grid borders */}
      <g opacity={baseProgress}>
        {Array.from({length: safeCols + 1}).map((_, c) => {
          const x = startX + c * resolvedCell;
          return (
            <line
              key={`v-${c}`}
              x1={x}
              y1={startY}
              x2={x}
              y2={startY + gridH}
              stroke={theme.colors.border}
              strokeWidth={c === 0 || c === safeCols ? 2.4 : 1.4}
            />
          );
        })}
        {Array.from({length: safeRows + 1}).map((_, r) => {
          const y = startY + r * resolvedCell;
          return (
            <line
              key={`h-${r}`}
              x1={startX}
              y1={y}
              x2={startX + gridW}
              y2={y}
              stroke={theme.colors.border}
              strokeWidth={r === 0 || r === safeRows ? 2.4 : 1.4}
            />
          );
        })}
      </g>

      {/* Coordinate ticks */}
      {showCoordinates && (
        <g opacity={baseProgress}>
          {Array.from({length: safeCols + 1}).map((_, c) => {
            const p = vertexToSvg(c, 0);
            const labelY = origin === 'bottom-left' ? startY + gridH + 26 : startY - 24;
            return (
              <SvgLatex
                key={`cx-${c}`}
                latex={String(c)}
                x={p.x}
                y={labelY}
                fontSize={20}
                color={theme.colors.textSecondary}
              />
            );
          })}
          {Array.from({length: safeRows + 1}).map((_, r) => {
            const p = vertexToSvg(0, r);
            return (
              <SvgLatex
                key={`cy-${r}`}
                latex={String(r)}
                x={startX - 24}
                y={p.y}
                fontSize={20}
                color={theme.colors.textSecondary}
              />
            );
          })}
        </g>
      )}

      {/* Lattice paths */}
      {paths.map((lp, pIdx) => {
        if (lp.points.length < 2) {
          return null;
        }
        const pathDelay = lp.delayFrames ?? durationFrames * 0.6 + pIdx * 24;
        const pathDur = lp.durationFrames ?? 36;
        const pProg =
          pathDur > 0
            ? interpolate(localFrame - pathDelay, [0, pathDur], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : localFrame >= pathDelay
              ? 1
              : 0;

        if (pProg <= 0.01) {
          return null;
        }

        const svgPts = lp.points.map(([colC, rowC]) => vertexToSvg(colC, rowC));
        const len = computePolylineLength(svgPts);
        const pathD = svgPts
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
          .join(' ');
        const strokeCol = lp.color ?? (pIdx % 2 === 0 ? theme.colors.accent : theme.colors.tones.warning.ink);
        const last = svgPts[svgPts.length - 1];
        const prev = svgPts[svgPts.length - 2];
        const mid = svgPts[Math.floor(svgPts.length / 2)];
        const angle = Math.atan2(last.y - prev.y, last.x - prev.x);
        const headSize = 12;

        return (
          <g key={lp.id ?? `path-${pIdx}`}>
            <path
              d={pathD}
              fill="none"
              stroke={strokeCol}
              strokeWidth={lp.strokeWidth ?? 4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={lp.dashed ? '10 6' : len}
              strokeDashoffset={lp.dashed ? undefined : len * (1 - pProg)}
              opacity={lp.dashed ? pProg : 1}
            />
            {lp.showVertices !== false &&
              svgPts.map((pt, vIdx) => {
                const vThresh = vIdx / Math.max(1, svgPts.length - 1);
                if (pProg + 0.02 < vThresh) {
                  return null;
                }
                return <circle key={`pv-${vIdx}`} cx={pt.x} cy={pt.y} r={5.5} fill={strokeCol} />;
              })}
            {lp.showArrow !== false && pProg > 0.94 && (
              <polygon
                points={`${last.x},${last.y} ${last.x - headSize * Math.cos(angle - Math.PI / 6)},${last.y - headSize * Math.sin(angle - Math.PI / 6)} ${last.x - headSize * Math.cos(angle + Math.PI / 6)},${last.y - headSize * Math.sin(angle + Math.PI / 6)}`}
                fill={strokeCol}
              />
            )}
            {lp.label && pProg > 0.5 && (
              <SvgLatex
                latex={lp.label}
                x={mid.x + 14}
                y={mid.y - 20}
                fontSize={21}
                color={strokeCol}
                opacity={pProg}
                halo
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
