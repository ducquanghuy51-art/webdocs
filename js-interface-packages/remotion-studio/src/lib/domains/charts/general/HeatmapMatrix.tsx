import React, {useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  isBrightColor,
  lerpRgbColor,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type HeatmapColorScale =
  | 'sequential'
  | 'diverging'
  | 'confusion'
  | {lowColor: string; midColor?: string; highColor: string};

export interface HeatmapAxisItem {
  label: string;
  labelLatex?: string;
}

export interface HeatmapHighlightCell {
  row: number;
  col: number;
  color?: string;
}

export interface HeatmapMatrixProps {
  values: Array<Array<number | null>>;
  rowLabels: Array<string | HeatmapAxisItem>;
  colLabels: Array<string | HeatmapAxisItem>;
  colorScale?: HeatmapColorScale;
  minValue?: number;
  maxValue?: number;
  title?: string;
  xAxisTitle?: string;
  yAxisTitle?: string;
  showValues?: boolean;
  showColorbar?: boolean;
  decimalPlaces?: number;
  unit?: string;
  nullLabel?: string;
  highlightCells?: HeatmapHighlightCell[];
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const normalizeAxisItem = (item: string | HeatmapAxisItem): HeatmapAxisItem =>
  typeof item === 'string' ? {label: item} : item;

const formatCellNumber = (v: number, decimals?: number): string => {
  if (!Number.isFinite(v)) return '—';
  if (decimals !== undefined) return v.toFixed(decimals);
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));
};

export const HeatmapMatrix: React.FC<HeatmapMatrixProps> = ({
  values,
  rowLabels,
  colLabels,
  colorScale = 'sequential',
  minValue,
  maxValue,
  title,
  xAxisTitle,
  yAxisTitle,
  showValues = true,
  showColorbar = true,
  decimalPlaces,
  unit = '',
  nullLabel = '—',
  highlightCells,
  width = 1040,
  height = 660,
  staggerFrames = 2,
  delayFrames = 0,
  ariaLabel = '2D heatmap and confusion matrix',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const numRows = Math.max(1, rowLabels.length, values.length);
  const numCols = Math.max(1, colLabels.length, ...(values.map((r) => r.length)));

  const {resolvedMin, resolvedMax, resolvedDecimals} = useMemo(() => {
    const nums: number[] = [];
    for (const row of values) {
      for (const v of row) {
        if (v !== null && Number.isFinite(v)) nums.push(v);
      }
    }
    const rawMin = nums.length > 0 ? Math.min(...nums) : 0;
    const rawMax = nums.length > 0 ? Math.max(...nums) : 1;
    const hasDecimal = nums.some((v) => !Number.isInteger(v));

    if (colorScale === 'diverging' && minValue === undefined && maxValue === undefined) {
      const absMax = Math.max(1e-6, Math.abs(rawMin), Math.abs(rawMax));
      return {
        resolvedMin: -absMax,
        resolvedMax: absMax,
        resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),
      };
    }

    const rMin = minValue ?? (colorScale === 'confusion' || rawMin >= 0 ? Math.min(0, rawMin) : rawMin);
    const rMax = maxValue ?? (rawMax > rMin ? rawMax : rMin + 1);
    return {
      resolvedMin: rMin,
      resolvedMax: rMax,
      resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),
    };
  }, [values, colorScale, minValue, maxValue, decimalPlaces]);

  const palette = useMemo(() => {
    const baseSurface = theme.colors.surfaceElevated;
    if (typeof colorScale === 'object') {
      return {
        low: colorScale.lowColor,
        mid: colorScale.midColor ?? baseSurface,
        high: colorScale.highColor,
      };
    }
    if (colorScale === 'diverging') {
      return {
        low: theme.colors.tones.danger.ink,
        mid: baseSurface,
        high: theme.colors.accent,
      };
    }
    if (colorScale === 'confusion') {
      return {
        low: baseSurface,
        mid: baseSurface,
        high: theme.colors.tones.success.ink,
        offDiagHigh: theme.colors.tones.danger.ink,
      };
    }
    return {
      low: baseSurface,
      mid: baseSurface,
      high: theme.colors.accent,
    };
  }, [colorScale, theme.colors]);

  const getCellFill = (val: number | null, r: number, c: number): string => {
    if (val === null || !Number.isFinite(val)) {
      return theme.mode === 'dark' ? theme.colors.background : theme.colors.grid;
    }
    if (colorScale === 'confusion') {
      const norm = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
      const t = Math.max(0.08, Math.min(1, norm));
      return r === c
        ? lerpRgbColor(palette.low, palette.high, t)
        : lerpRgbColor(palette.low, palette.offDiagHigh ?? theme.colors.tones.danger.ink, norm * 0.85);
    }
    if (colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) {
      const mid = (resolvedMin + resolvedMax) / 2;
      if (val >= mid) {
        const t = (val - mid) / Math.max(1e-6, resolvedMax - mid);
        return lerpRgbColor(palette.mid, palette.high, t);
      }
      const t = (mid - val) / Math.max(1e-6, mid - resolvedMin);
      return lerpRgbColor(palette.mid, palette.low, t);
    }
    const t = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
    return lerpRgbColor(palette.low, palette.high, t);
  };

  const hasTitle = Boolean(title);
  const padTop = (hasTitle ? 60 : 28) + (xAxisTitle ? 38 : 10) + 46;
  const padLeft = (yAxisTitle ? 56 : 24) + 132;
  const padRight = showColorbar ? 108 : 36;
  const padBottom = 34;

  const gridW = Math.max(120, width - padLeft - padRight);
  const gridH = Math.max(120, height - padTop - padBottom);
  const cellW = gridW / numCols;
  const cellH = gridH / numRows;

  const parsedRows = rowLabels.map(normalizeAxisItem);
  const parsedCols = colLabels.map(normalizeAxisItem);
  const gradId = useSvgId('hm-grad');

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
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={palette.low} />
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (
            <stop offset="50%" stopColor={palette.mid} />
          )}
          <stop offset="100%" stopColor={palette.high} />
        </linearGradient>
      </defs>

      {title && (
        <text
          fontFamily={theme.fonts.display}
          x={width / 2}
          y={36}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {xAxisTitle && (
        <text
          x={padLeft + gridW / 2}
          y={hasTitle ? 72 : 34}
          fill={theme.colors.textSecondary}
          fontSize={19}
          fontWeight={600}
          textAnchor="middle"
        >
          {xAxisTitle}
        </text>
      )}

      {yAxisTitle && (
        <text
          x={32}
          y={padTop + gridH / 2}
          fill={theme.colors.textSecondary}
          fontSize={19}
          fontWeight={600}
          textAnchor="middle"
          transform={`rotate(-90 32 ${padTop + gridH / 2})`}
        >
          {yAxisTitle}
        </text>
      )}

      {/* Column Headers */}
      {parsedCols.map((col, cIdx) => {
        const cx = padLeft + (cIdx + 0.5) * cellW;
        const cy = padTop - 20;
        return col.labelLatex ? (
          <SvgLatex
            key={`hm-col-${cIdx}`}
            latex={col.labelLatex}
            x={cx}
            y={cy}
            fontSize={18}
            color={theme.colors.textPrimary}
          />
        ) : (
          <text
            key={`hm-col-${cIdx}`}
            x={cx}
            y={cy + 6}
            fill={theme.colors.textPrimary}
            fontSize={18}
            fontWeight={600}
            textAnchor="middle"
          >
            {col.label}
          </text>
        );
      })}

      {/* Row Headers */}
      {parsedRows.map((row, rIdx) => {
        const rx = padLeft - 14;
        const ry = padTop + (rIdx + 0.5) * cellH;
        return row.labelLatex ? (
          <SvgLatex
            key={`hm-row-${rIdx}`}
            latex={row.labelLatex}
            x={rx}
            y={ry}
            fontSize={18}
            anchor="end"
            color={theme.colors.textPrimary}
          />
        ) : (
          <text
            key={`hm-row-${rIdx}`}
            x={rx}
            y={ry + 6}
            fill={theme.colors.textPrimary}
            fontSize={18}
            fontWeight={600}
            textAnchor="end"
          >
            {row.label}
          </text>
        );
      })}

      {/* Heatmap Cells */}
      {Array.from({length: numRows}, (_, rIdx) =>
        Array.from({length: numCols}, (__, cIdx) => {
          const val = values[rIdx]?.[cIdx] ?? null;
          const cellDelay = delayFrames + (rIdx + cIdx) * staggerFrames;
          const pop = Math.max(
            0,
            (reducedMotion ? 1 : spring({
              frame: Math.max(0, frame - cellDelay),
              fps,
              config: {damping: 20, stiffness: 150},
            }))
          );
          const x = padLeft + cIdx * cellW;
          const y = padTop + rIdx * cellH;
          const fill = getCellFill(val, rIdx, cIdx);
          const darkContrastText =
            theme.mode === 'light' ? theme.colors.textPrimary : theme.colors.textOnAccent;
          const lightContrastText =
            theme.mode === 'dark' ? theme.colors.textPrimary : theme.colors.textOnAccent;
          const textColor =
            val === null
              ? theme.colors.textSecondary
              : isBrightColor(fill)
                ? darkContrastText
                : lightContrastText;
          const hl = highlightCells?.find((h) => h.row === rIdx && h.col === cIdx);
          const cellFontSize = Math.max(15, Math.min(24, Math.round(Math.min(cellW, cellH) * 0.28)));

          return (
            <g key={`hm-cell-${rIdx}-${cIdx}`} opacity={Math.min(1, pop * 1.4)}>
              <rect
                x={x + 2}
                y={y + 2}
                width={Math.max(4, cellW - 4)}
                height={Math.max(4, cellH - 4)}
                rx={8}
                fill={fill}
                stroke={hl ? (hl.color ?? theme.colors.tones.warning.ink) : theme.colors.borderSubtle}
                strokeWidth={hl ? 3.5 : 1.5}
              />
              {showValues && (
                <text
                  x={x + cellW / 2}
                  y={y + cellH / 2 + cellFontSize * 0.34}
                  fill={textColor}
                  fontSize={cellFontSize}
                  fontWeight={600}
                  textAnchor="middle"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {val === null ? nullLabel : `${formatCellNumber(val, resolvedDecimals)}${unit}`}
                </text>
              )}
            </g>
          );
        })
      )}

      {/* Colorbar Scale */}
      {showColorbar && (
        <g transform={`translate(${padLeft + gridW + 26}, ${padTop})`}>
          <rect
            x={0}
            y={0}
            width={20}
            height={gridH}
            rx={6}
            fill={`url(#${gradId})`}
            stroke={theme.colors.border}
            strokeWidth={1.5}
          />
          <text
            x={28}
            y={14}
            fill={theme.colors.textSecondary}
            fontSize={16}
            fontWeight={600}
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {formatCellNumber(resolvedMax, resolvedDecimals)}
            {unit}
          </text>
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (
            <text
              x={28}
              y={gridH / 2 + 5}
              fill={theme.colors.textSecondary}
              fontSize={16}
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatCellNumber((resolvedMin + resolvedMax) / 2, resolvedDecimals)}
            </text>
          )}
          <text
            x={28}
            y={gridH - 2}
            fill={theme.colors.textSecondary}
            fontSize={16}
            fontWeight={600}
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {formatCellNumber(resolvedMin, resolvedDecimals)}
            {unit}
          </text>
        </g>
      )}
    </svg>
  );
};
