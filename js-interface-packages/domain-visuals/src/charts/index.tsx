import type { FC } from 'react';
import {
  UNIFIED_STROKE_SCALE,
  clampProgress,
  resolveVisualTokens,
  type DomainVisualBaseProps,
} from '../theme.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { SvgMathLabel } from '../math-label.js';
import { formatScientificText } from '../geometry-utils.js';

export interface BoxPlotGroup {
  readonly id?: string;
  readonly label: string;
  readonly min: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  readonly max: number;
  readonly mean?: number;
  readonly outliers?: readonly number[];
}

export interface BoxPlotViewProps extends DomainVisualBaseProps {
  readonly groups: readonly BoxPlotGroup[];
  readonly orientation?: 'vertical' | 'horizontal';
  readonly domain?: readonly [number, number];
  readonly showOutliers?: boolean;
  readonly showMean?: boolean;
  readonly referenceLine?: number;
  readonly highlightGroupId?: string;
}

/**
 * Pure SVG box-and-whisker plot for descriptive statistics.
 */
export const BoxPlotView: FC<BoxPlotViewProps> = ({
  groups,
  orientation = 'vertical',
  domain,
  showOutliers = true,
  showMean = false,
  referenceLine,
  highlightGroupId,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const isHorizontal = orientation === 'horizontal';
  const padL = isHorizontal ? 96 : 56;
  const padR = 28;
  const padT = title ? 46 : 24;
  const padB = 42;
  const allVals = groups.flatMap((g) => [
    g.min,
    g.max,
    ...(showOutliers && g.outliers ? g.outliers : []),
    ...(showMean && typeof g.mean === 'number' ? [g.mean] : []),
  ]);
  if (typeof referenceLine === 'number') allVals.push(referenceLine);
  const minV = domain ? domain[0] : allVals.length ? Math.min(...allVals) : 0;
  const maxV = domain ? domain[1] : allVals.length ? Math.max(...allVals) : 10;
  const span = maxV - minV || 1;
  const toY = (v: number) => padT + ((maxV - v) / span) * (height - padT - padB);
  const toX = (v: number) => padL + ((v - minV) / span) * (width - padL - padR);
  const ticks = Array.from({ length: 5 }, (_, i) => minV + (span * i) / 4);

  const slotW = (width - padL - padR) / Math.max(1, groups.length);
  const slotH = (height - padT - padB) / Math.max(1, groups.length);
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Box plot" className={className} medium={medium}>
      {ticks.map((tk, i) =>
        isHorizontal ? (
          <g key={`bpt-${i}`}>
            <line x1={toX(tk)} y1={padT} x2={toX(tk)} y2={height - padB} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={toX(tk)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {formatScientificText(fmtNum(tk, 1))}
            </text>
          </g>
        ) : (
          <g key={`bpt-${i}`}>
            <line x1={padL} y1={toY(tk)} x2={width - padR} y2={toY(tk)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={toY(tk) + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {formatScientificText(fmtNum(tk, 1))}
            </text>
          </g>
        ),
      )}

      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />

      {typeof referenceLine === 'number' ? (
        isHorizontal ? (
          <line x1={toX(referenceLine)} y1={padT} x2={toX(referenceLine)} y2={height - padB} stroke={t.highlight} strokeWidth={1.8} strokeDasharray="6 4" />
        ) : (
          <line x1={padL} y1={toY(referenceLine)} x2={width - padR} y2={toY(referenceLine)} stroke={t.highlight} strokeWidth={1.8} strokeDasharray="6 4" />
        )
      ) : null}

      {groups.map((g, idx) => {
        const isHighlighted = Boolean(highlightGroupId && (g.id === highlightGroupId || g.label === highlightGroupId));
        const color = palette[idx % palette.length];
        const strokeW = isHighlighted ? 3 : 2;
        const fillOp = isHighlighted ? 0.4 : 0.25;

        if (isHorizontal) {
          const cy = padT + slotH * (idx + 0.5);
          const xMin = toX(g.min);
          const xQ1 = toX(g.q1);
          const xMed = toX(g.median);
          const xQ3 = toX(g.q3);
          const xMax = toX(g.max);
          const boxH = Math.min(36, slotH * 0.52);
          return (
            <g key={`bp-${idx}`} opacity={0.25 + 0.75 * p}>
              <line x1={xMin} y1={cy} x2={xMax} y2={cy} stroke={t.axis} strokeWidth={1.8} />
              <line x1={xMin} y1={cy - 8} x2={xMin} y2={cy + 8} stroke={t.axis} strokeWidth={1.8} />
              <line x1={xMax} y1={cy - 8} x2={xMax} y2={cy + 8} stroke={t.axis} strokeWidth={1.8} />
              <rect x={xQ1} y={cy - boxH / 2} width={Math.max(2, xQ3 - xQ1)} height={boxH} fill={color} fillOpacity={fillOp} stroke={color} strokeWidth={strokeW} rx={4} />
              <line x1={xMed} y1={cy - boxH / 2} x2={xMed} y2={cy + boxH / 2} stroke={t.ink} strokeWidth={2.5} />
              {showMean && typeof g.mean === 'number' ? (
                <circle cx={toX(g.mean)} cy={cy} r={4} fill={t.accent} />
              ) : null}
              {showOutliers && g.outliers?.map((ov, oi) => (
                <circle key={`out-${oi}`} cx={toX(ov)} cy={cy} r={3.5} fill="none" stroke={color} strokeWidth={1.8} />
              ))}
              <text x={padL - 10} y={cy + 4} textAnchor="end" fill={t.ink} fontSize={12} fontWeight={600}>
                {g.label}
              </text>
            </g>
          );
        }

        const cx = padL + slotW * (idx + 0.5);
        const yMin = toY(g.min);
        const yQ1 = toY(g.q1);
        const yMed = toY(g.median);
        const yQ3 = toY(g.q3);
        const yMax = toY(g.max);
        const boxW = Math.min(48, slotW * 0.48);

        return (
          <g key={`bp-${idx}`} opacity={0.25 + 0.75 * p}>
            <line x1={cx} y1={yMax} x2={cx} y2={yMin} stroke={t.axis} strokeWidth={1.8} />
            <line x1={cx - 10} y1={yMax} x2={cx + 10} y2={yMax} stroke={t.axis} strokeWidth={1.8} />
            <line x1={cx - 10} y1={yMin} x2={cx + 10} y2={yMin} stroke={t.axis} strokeWidth={1.8} />
            <rect
              x={cx - boxW / 2}
              y={yQ3}
              width={boxW}
              height={Math.max(2, yQ1 - yQ3)}
              fill={color}
              fillOpacity={fillOp}
              stroke={color}
              strokeWidth={strokeW}
              rx={4}
            />
            <line x1={cx - boxW / 2} y1={yMed} x2={cx + boxW / 2} y2={yMed} stroke={t.ink} strokeWidth={2.5} />
            {showMean && typeof g.mean === 'number' ? (
              <circle cx={cx} cy={toY(g.mean)} r={4} fill={t.accent} />
            ) : null}
            {showOutliers && g.outliers?.map((ov, oi) => (
              <circle key={`out-${oi}`} cx={cx} cy={toY(ov)} r={3.5} fill="none" stroke={color} strokeWidth={1.8} />
            ))}
            <text x={cx} y={height - 16} textAnchor="middle" fill={t.ink} fontSize={12} fontWeight={600}>
              {g.label}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface HistogramBin {
  readonly label: string;
  readonly count: number;
}

export interface HistogramViewProps extends DomainVisualBaseProps {
  readonly bins: readonly HistogramBin[];
  readonly showPolygon?: boolean;
  readonly showOgive?: boolean;
  readonly highlightBins?: readonly number[];
}

/**
 * Pure SVG frequency histogram.
 */
export const HistogramView: FC<HistogramViewProps> = ({
  bins,
  showPolygon = false,
  showOgive = false,
  highlightBins,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const padL = 52;
  const padR = 24;
  const padT = title ? 46 : 24;
  const padB = 44;
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const maxC = Math.max(1, ...bins.map((b) => b.count));
  const totalCount = Math.max(1, bins.reduce((s, b) => s + b.count, 0));
  const barW = plotW / Math.max(1, bins.length);
  const yTicks = [0, maxC / 2, maxC];
  const polygonPts = bins.map((b, idx) => {
    const h = (b.count / maxC) * plotH * p;
    const x = padL + idx * barW + barW / 2;
    const y = height - padB - h;
    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  let cumCount = 0;
  const ogivePts = bins.map((b, idx) => {
    cumCount += b.count;
    const h = (cumCount / totalCount) * plotH * p;
    const x = padL + idx * barW + barW / 2;
    const y = height - padB - h;
    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Histogram" className={className} medium={medium}>
      {yTicks.map((yt, i) => {
        const y = height - padB - (yt / maxC) * plotH;
        return (
          <g key={`hyt-${i}`}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {fmtNum(yt, yt % 1 === 0 ? 0 : 1)}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />

      {bins.map((b, idx) => {
        const h = (b.count / maxC) * plotH * p;
        const x = padL + idx * barW + 0.5;
        const y = height - padB - h;
        const isHi = highlightBins?.includes(idx) ?? false;
        return (
          <g key={`bin-${idx}`}>
            <rect
              x={x}
              y={y}
              width={Math.max(2, barW - 1)}
              height={Math.max(0, h)}
              fill={isHi ? t.accent : t.primary}
              fillOpacity={isHi ? 0.92 : 0.82}
              rx={1.5}
            />
            <text x={padL + idx * barW + barW / 2} y={height - 18} textAnchor="middle" fill={t.muted} fontSize={11}>
              {b.label}
            </text>
          </g>
        );
      })}
      {showPolygon && bins.length > 0 ? <path d={polygonPts} fill="none" stroke={t.secondary} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {showOgive && bins.length > 0 ? <path d={ogivePts} fill="none" stroke={t.highlight} strokeWidth={2} strokeDasharray="6 4" /> : null}
    </SvgFrame>
  );
};

export interface ScatterPoint {
  readonly x: number;
  readonly y: number;
}

export interface ScatterRegressionViewProps extends DomainVisualBaseProps {
  readonly points: readonly ScatterPoint[];
  readonly slope?: number;
  readonly intercept?: number;
  readonly rSquared?: number;
  readonly showEquation?: boolean;
  readonly showR2?: boolean;
  readonly showResiduals?: boolean;
}

/**
 * Pure SVG scatter plot with optional linear regression line.
 */
export const ScatterRegressionView: FC<ScatterRegressionViewProps> = ({
  points,
  slope,
  intercept,
  rSquared,
  showEquation = false,
  showR2 = true,
  showResiduals = false,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const padL = 52;
  const padR = 28;
  const padT = title ? 48 : 26;
  const padB = 42;

  const xs = points.map((pt) => pt.x);
  const ys = points.map((pt) => pt.y);
  const minX = xs.length ? Math.min(...xs) : 0;
  const maxX = xs.length ? Math.max(...xs) : 10;
  const minY = ys.length ? Math.min(...ys) : 0;
  const maxY = ys.length ? Math.max(...ys) : 10;
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;

  const toX = (x: number) => padL + ((x - minX) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / spanY) * (height - padT - padB);
  const xTicks = Array.from({ length: 5 }, (_, i) => minX + (spanX * i) / 4);
  const yTicks = Array.from({ length: 4 }, (_, i) => minY + (spanY * i) / 3);

  const hasLine = typeof slope === 'number' && typeof intercept === 'number';
  const lx1 = minX;
  const ly1 = hasLine ? slope * lx1 + intercept : 0;
  const lx2 = minX + spanX * p;
  const ly2 = hasLine ? slope * lx2 + intercept : 0;
  const eqAnchorLeft = hasLine && slope >= 0;

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Scatter regression plot" className={className} medium={medium}>
      {xTicks.map((tx, i) => (
        <g key={`srx-${i}`}>
          <line x1={toX(tx)} y1={padT} x2={toX(tx)} y2={height - padB} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={toX(tx)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
            {formatScientificText(fmtNum(tx, 1))}
          </text>
        </g>
      ))}
      {yTicks.map((ty, i) => (
        <g key={`sry-${i}`}>
          <line x1={padL} y1={toY(ty)} x2={width - padR} y2={toY(ty)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(ty) + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
            {formatScientificText(fmtNum(ty, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />

      {points.map((pt, idx) => (
        <circle
          key={`sp-${idx}`}
          cx={toX(pt.x)}
          cy={toY(pt.y)}
          r={4.5}
          fill={t.primary}
          stroke={t.canvas}
          strokeWidth={1.2}
          opacity={p > 0.05 ? 0.92 : 0}
        />
      ))}

      {showResiduals && hasLine && p > 0.1
        ? points.map((pt, idx) => (
            <line
              key={`res-${idx}`}
              x1={toX(pt.x)}
              y1={toY(pt.y)}
              x2={toX(pt.x)}
              y2={toY(slope * pt.x + intercept)}
              stroke={t.highlight}
              strokeWidth={1.4}
              strokeDasharray="3 3"
              opacity={0.75}
            />
          ))
        : null}

      {hasLine && p > 0.05 ? (
        <line
          x1={toX(lx1)}
          y1={toY(ly1)}
          x2={toX(lx2)}
          y2={toY(ly2)}
          stroke={t.accent}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      ) : null}

      {showEquation && hasLine ? (
        <SvgMathLabel
          x={eqAnchorLeft ? padL + 10 : width - padR - 4}
          y={padT + 14}
          text={
            latexMode === 'svg-foreign-object'
              ? `\\hat{y} = ${slope.toFixed(2)}x ${intercept >= 0 ? '+' : '-'} ${Math.abs(intercept).toFixed(2)}`
              : `y = ${slope.toFixed(2)}x ${intercept >= 0 ? '+' : '−'} ${Math.abs(intercept).toFixed(2)}`
          }
          textAnchor={eqAnchorLeft ? 'start' : 'end'}
          dominantBaseline="middle"
          fill={t.accent}
          fontSize={12}
          fontWeight={700}
          latexMode={latexMode}
          haloColor={t.canvas}
        />
      ) : null}

      {showR2 && typeof rSquared === 'number' ? (
        <SvgMathLabel
          x={eqAnchorLeft ? padL + 10 : width - padR - 4}
          y={padT + (showEquation && hasLine ? 34 : 14)}
          text={latexMode === 'svg-foreign-object' ? `R^2 = ${rSquared.toFixed(3)}` : `R² = ${rSquared.toFixed(3)}`}
          textAnchor={eqAnchorLeft ? 'start' : 'end'}
          dominantBaseline="middle"
          fill={t.muted}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
          haloColor={t.canvas}
        />
      ) : null}
    </SvgFrame>
  );
};

export interface BarChartItem {
  readonly label: string;
  readonly value: number;
  readonly color?: string;
}

export interface BarChartViewProps extends DomainVisualBaseProps {
  readonly bars: readonly BarChartItem[];
  readonly unit?: string;
}

/**
 * Pure SVG vertical bar chart.
 */
export const BarChartView: FC<BarChartViewProps> = ({
  bars,
  unit = '',
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const padL = 50;
  const padR = 24;
  const padT = title ? 48 : 28;
  const padB = 42;
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const maxV = Math.max(1, ...bars.map((b) => b.value));
  const yTicks = [0, maxV / 2, maxV];
  const slotW = plotW / Math.max(1, bars.length);
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Bar chart" className={className} medium={medium}>
      {yTicks.map((yt, i) => {
        const y = height - padB - (yt / maxV) * plotH;
        return (
          <g key={`bcyt-${i}`}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {fmtNum(yt, yt % 1 === 0 ? 0 : 1)}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      {bars.map((b, idx) => {
        const h = (b.value / maxV) * plotH * p;
        const barW = Math.min(54, slotW * 0.62);
        const x = padL + idx * slotW + (slotW - barW) / 2;
        const y = height - padB - h;
        const fill = b.color ?? palette[idx % palette.length];
        return (
          <g key={`bar-${idx}`}>
            <rect x={x} y={y} width={barW} height={Math.max(0, h)} fill={fill} rx={4} />
            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fill={t.ink} fontSize={11} fontWeight={700} fontFamily={t.fontMono}>
              {formatScientificText(`${b.value}${unit}`)}
            </text>
            <text x={x + barW / 2} y={height - 18} textAnchor="middle" fill={t.muted} fontSize={11}>
              {b.label}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface LineChartSeries {
  readonly label: string;
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly color?: string;
}

export interface LineChartViewProps extends DomainVisualBaseProps {
  readonly series: readonly LineChartSeries[];
  readonly xLabel?: string;
  readonly yLabel?: string;
}

/**
 * Pure SVG multi-series line chart.
 */
export const LineChartView: FC<LineChartViewProps> = ({
  series,
  xLabel,
  yLabel,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const useDirectLabel = series.length < 3;
  const padL = 52;
  const padR = useDirectLabel ? 76 : 24;
  const padT = title ? 52 : useDirectLabel ? 26 : 42;
  const padB = 42;
  const allPts = series.flatMap((s) => s.points);
  const minX = allPts.length ? Math.min(...allPts.map((pt) => pt.x)) : 0;
  const maxX = allPts.length ? Math.max(...allPts.map((pt) => pt.x)) : 10;
  const minY = allPts.length ? Math.min(...allPts.map((pt) => pt.y)) : 0;
  const maxY = allPts.length ? Math.max(...allPts.map((pt) => pt.y)) : 10;
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const toX = (x: number) => padL + ((x - minX) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / spanY) * (height - padT - padB);
  const palette = [t.primary, t.secondary, t.accent, t.highlight];
  const yTicks = [minY, (minY + maxY) / 2, maxY];
  const xTicks = [minX, (minX + maxX) / 2, maxX];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Line chart" className={className} medium={medium}>
      {yTicks.map((yt, i) => (
        <g key={`lcyt-${i}`}>
          <line x1={padL} y1={toY(yt)} x2={width - padR} y2={toY(yt)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(yt) + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
            {formatScientificText(fmtNum(yt, 1))}
          </text>
        </g>
      ))}
      {xTicks.map((xt, i) => (
        <text key={`lcxt-${i}`} x={toX(xt)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
          {formatScientificText(fmtNum(xt, 1))}
        </text>
      ))}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />

      {!useDirectLabel ? (
        <g>
          {series.map((s, sIdx) => {
            const color = s.color ?? palette[sIdx % palette.length];
            const lx = width - padR - (series.length - 1 - sIdx) * 86;
            const ly = padT - 16;
            return (
              <g key={`lcl-${sIdx}`}>
                <line x1={lx - 18} y1={ly} x2={lx - 4} y2={ly} stroke={color} strokeWidth={2.5} strokeLinecap="round" />
                <text x={lx} y={ly + 4} fill={t.ink} fontSize={11} fontWeight={600}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}

      {series.map((s, sIdx) => {
        const count = Math.max(1, Math.round(s.points.length * p));
        const vis = s.points.slice(0, count);
        const d = vis
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.y).toFixed(1)}`)
          .join(' ');
        const color = s.color ?? palette[sIdx % palette.length];
        const last = vis[vis.length - 1];
        return d ? (
          <g key={`lc-${sIdx}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={UNIFIED_STROKE_SCALE.primary} strokeLinecap="round" strokeLinejoin="round" />
            {last ? <circle cx={toX(last.x)} cy={toY(last.y)} r={3.5} fill={color} stroke={t.canvas} strokeWidth={1.2} /> : null}
            {useDirectLabel && last && s.label ? (
              <text
                x={toX(last.x) + 8}
                y={toY(last.y) + 4}
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                paintOrder="stroke fill"
                stroke={t.canvas}
                strokeWidth={3.5}
                strokeLinejoin="round"
              >
                {s.label}
              </text>
            ) : null}
          </g>
        ) : null;
      })}
      {xLabel ? (
        <text x={(padL + width - padR) / 2} y={height - 10} textAnchor="middle" fill={t.muted} fontSize={11}>
          {xLabel}
        </text>
      ) : null}
      {yLabel ? (
        <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.muted} fontSize={11}>
          {yLabel}
        </text>
      ) : null}
    </SvgFrame>
  );
};

export * from './stats-visuals.js';
