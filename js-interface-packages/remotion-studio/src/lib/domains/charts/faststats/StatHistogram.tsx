import React, {useMemo} from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  binNumericValues,
  ComputedHistogramBin,
  computeHistogramBins,
  computePolylineLength,
  HistogramBinInput,
  mapDomainToSvg,
  MotionTimingProps,
  niceTickValues,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type HistogramMetric = 'auto' | 'count' | 'frequency' | 'density';

export interface StatHistogramProps extends MotionTimingProps {
  /** Grouped continuous interval bins [from, to) with counts. */
  bins?: HistogramBinInput[];
  /** Optional raw sample values to auto-bin when `bins` is omitted. */
  values?: number[];
  binCount?: number;
  binRange?: [number, number];
  binStep?: number;
  metric?: HistogramMetric;
  title?: string;
  xLabel?: string;
  xLabelLatex?: string;
  yLabel?: string;
  yLabelLatex?: string;
  showValues?: boolean;
  showPolygon?: boolean;
  showOgive?: boolean;
  intervalNotation?: boolean;
  highlightBins?: number[];
  decimalPlaces?: number;
  width?: number;
  height?: number;
  staggerFrames?: number;
  defaultColor?: string;
  polygonColor?: string;
  ogiveColor?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const formatNum = (val: number, decimals?: number): string => {
  if (!Number.isFinite(val)) return '0';
  if (decimals !== undefined) {
    return val.toFixed(decimals);
  }
  const rounded = Number(val.toPrecision(6));
  if (Number.isInteger(rounded)) return String(rounded);
  return String(Number(rounded.toFixed(3)));
};

export const StatHistogram: React.FC<StatHistogramProps> = ({
  bins,
  values,
  binCount,
  binRange,
  binStep,
  metric = 'auto',
  title,
  xLabel,
  xLabelLatex,
  yLabel,
  yLabelLatex,
  showValues = true,
  showPolygon = false,
  showOgive = false,
  intervalNotation = false,
  highlightBins,
  decimalPlaces,
  width = 1080,
  height = 640,
  staggerFrames = 4,
  delayFrames = 0,
  durationFrames,
  defaultColor,
  polygonColor,
  ogiveColor,
  ariaLabel = 'Grouped frequency histogram chart',
  style,
}) => {
  const resolvedDuration = durationFrames ?? 28;
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const barBaseColor = defaultColor ?? theme.colors.accent;
  const resolvedPolygonColor = polygonColor ?? theme.colors.tones.warning.ink;
  const resolvedOgiveColor = ogiveColor ?? theme.colors.tones.success.ink;

  const computedBins: ComputedHistogramBin[] = useMemo(() => {
    const source =
      bins && bins.length > 0
        ? bins
        : binNumericValues(values ?? [], {
            binCount,
            min: binRange?.[0],
            max: binRange?.[1],
            step: binStep,
          });
    return computeHistogramBins(source);
  }, [bins, values, binCount, binRange, binStep]);

  const resolvedMetric: Exclude<HistogramMetric, 'auto'> = useMemo(() => {
    if (metric !== 'auto') return metric;
    if (computedBins.length <= 1) return 'count';
    const w0 = computedBins[0].width;
    const unequal = computedBins.some((b) => Math.abs(b.width - w0) > Math.max(1e-6, w0 * 0.02));
    return unequal ? 'density' : 'count';
  }, [metric, computedBins]);

  const getMetricValue = (b: ComputedHistogramBin): number => {
    if (resolvedMetric === 'frequency') return b.relativeFrequency * 100;
    if (resolvedMetric === 'density') return b.density;
    return b.count;
  };

  const resolvedDecimals =
    decimalPlaces ?? (resolvedMetric === 'count' ? 0 : resolvedMetric === 'frequency' ? 1 : 2);

  const hasTitle = Boolean(title);
  const hasLegend = showPolygon || showOgive;
  const padLeft = yLabel || yLabelLatex ? 102 : 84;
  const padRight = showOgive ? 92 : 48;
  const padTop = (hasTitle ? 48 : 16) + (hasLegend ? 38 : 20);
  const padBottom = xLabel || xLabelLatex ? 98 : 72;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minX = computedBins.length > 0 ? computedBins[0].from : 0;
  const maxX = computedBins.length > 0 ? computedBins[computedBins.length - 1].to : 1;
  const maxMetricVal = Math.max(
    1e-6,
    ...computedBins.map((b) => getMetricValue(b))
  );
  const yMax = maxMetricVal * 1.16;

  const toSvgX = (x: number) => mapDomainToSvg(x, [minX, maxX], [padLeft, padLeft + plotW]);
  const toSvgY = (y: number) => mapDomainToSvg(y, [0, yMax], [padTop + plotH, padTop]);
  const toOgiveY = (pct: number) => mapDomainToSvg(pct, [0, 100], [padTop + plotH, padTop]);

  const yTicks = useMemo(() => niceTickValues([0, yMax], 5), [yMax]);

  const xBoundaries = useMemo(() => {
    if (computedBins.length === 0) return [];
    const pts: number[] = [computedBins[0].from];
    for (const b of computedBins) {
      const last = pts[pts.length - 1];
      if (Math.abs(b.from - last) > 1e-6) {
        pts.push(b.from);
      }
      pts.push(b.to);
    }
    return pts;
  }, [computedBins]);

  const polygonData = useMemo(() => {
    if (!showPolygon || computedBins.length === 0) return null;
    const pts = computedBins.map((b) => ({
      x: toSvgX(b.midpoint),
      y: toSvgY(getMetricValue(b)),
    }));
    const d = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
    return {pts, d, length: computePolylineLength(pts)};
  }, [showPolygon, computedBins, resolvedMetric, width, height, padTop, padLeft, padRight, padBottom]);

  const ogiveData = useMemo(() => {
    if (!showOgive || computedBins.length === 0) return null;
    const pts = [
      {x: toSvgX(computedBins[0].from), y: toOgiveY(0), pct: 0},
      ...computedBins.map((b) => ({
        x: toSvgX(b.to),
        y: toOgiveY(b.cumulativeFrequency * 100),
        pct: b.cumulativeFrequency * 100,
      })),
    ];
    const d = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
    return {pts, d, length: computePolylineLength(pts)};
  }, [showOgive, computedBins, width, height, padTop, padLeft, padRight, padBottom]);

  const overlayStart = delayFrames + computedBins.length * staggerFrames + 8;
  const overlayProgress =
    resolvedDuration > 0
      ? interpolate(frame - overlayStart, [0, resolvedDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= overlayStart
        ? 1
        : 0;

  const autoYAxisLabel =
    yLabel ??
    (resolvedMetric === 'density'
      ? 'Mật độ tần số'
      : resolvedMetric === 'frequency'
        ? 'Tần suất (%)'
        : 'Tần số (n)');

  const hasHighlightFilter = Boolean(highlightBins && highlightBins.length > 0);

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
      {/* Title */}
      {title && (
        <text
          fontFamily={theme.fonts.display}
          x={width / 2}
          y={34}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {/* Overlay Legend */}
      {hasLegend && (
        <g transform={`translate(${padLeft}, ${hasTitle ? 54 : 18})`}>
          <g>
            <rect x={0} y={4} width={18} height={14} rx={3} fill={barBaseColor} fillOpacity={0.8} />
            <text x={26} y={16} fill={theme.colors.textSecondary} fontSize={18} fontWeight={600}>
              {resolvedMetric === 'density'
                ? 'Biểu đồ cột (Mật độ)'
                : resolvedMetric === 'frequency'
                  ? 'Biểu đồ cột (Tần suất %)'
                  : 'Biểu đồ tần số'}
            </text>
          </g>
          {showPolygon && (
            <g transform="translate(240, 0)">
              <line
                x1={0}
                y1={11}
                x2={24}
                y2={11}
                stroke={resolvedPolygonColor}
                strokeWidth={3.5}
              />
              <circle cx={12} cy={11} r={4.5} fill={resolvedPolygonColor} />
              <text x={32} y={16} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>
                Đa giác tần số
              </text>
            </g>
          )}
          {showOgive && (
            <g transform={`translate(${showPolygon ? 440 : 240}, 0)`}>
              <line
                x1={0}
                y1={11}
                x2={24}
                y2={11}
                stroke={resolvedOgiveColor}
                strokeWidth={3.5}
                strokeDasharray="6 4"
              />
              <circle cx={12} cy={11} r={4.5} fill={resolvedOgiveColor} />
              <text x={32} y={16} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>
                Tần số tích lũy (Ogive)
              </text>
            </g>
          )}
        </g>
      )}

      {/* Horizontal Grid & Left Y Ticks */}
      {[0, ...yTicks].map((tv) => {
        const y = toSvgY(tv);
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;
        return (
          <g key={`hy-${tv}`}>
            <line
              x1={padLeft}
              y1={y}
              x2={padLeft + plotW}
              y2={y}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
            <text
              x={padLeft - 12}
              y={y + 6}
              fill={theme.colors.textSecondary}
              fontSize={18}
              textAnchor="end"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatNum(tv, resolvedMetric === 'count' ? 0 : undefined)}
            </text>
          </g>
        );
      })}

      {/* Right Y Axis for Ogive % */}
      {showOgive && (
        <g>
          <line
            x1={padLeft + plotW}
            y1={padTop}
            x2={padLeft + plotW}
            y2={padTop + plotH}
            stroke={resolvedOgiveColor}
            strokeOpacity={0.6}
            strokeWidth={2}
          />
          {[0, 25, 50, 75, 100].map((pct) => {
            const y = toOgiveY(pct);
            return (
              <g key={`og-tick-${pct}`}>
                <line
                  x1={padLeft + plotW}
                  y1={y}
                  x2={padLeft + plotW + 6}
                  y2={y}
                  stroke={resolvedOgiveColor}
                  strokeWidth={2}
                />
                <text
                  x={padLeft + plotW + 12}
                  y={y + 6}
                  fill={resolvedOgiveColor}
                  fontSize={17}
                  fontWeight={600}
                  textAnchor="start"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {pct}%
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Adjacent Histogram Bars */}
      {computedBins.map((bin, idx) => {
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
        const progress = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 18, stiffness: 120},
          }))
        );
        const val = getMetricValue(bin);
        const x1 = toSvgX(bin.from);
        const x2 = toSvgX(bin.to);
        const barW = Math.max(2, x2 - x1);
        const fullY = toSvgY(val);
        const fullH = Math.max(0, padTop + plotH - fullY);
        const barH = fullH * progress;
        const barY = padTop + plotH - barH;
        const isHighlighted = !hasHighlightFilter || highlightBins?.includes(idx);
        const fill = bin.color ?? barBaseColor;
        const displayVal = val * Math.min(1, progress);

        return (
          <g key={`hbin-${bin.from}-${bin.to}-${idx}`}>
            <rect
              x={x1}
              y={barY}
              width={barW}
              height={barH}
              fill={fill}
              fillOpacity={isHighlighted ? 0.85 : 0.25}
              stroke={theme.colors.background}
              strokeWidth={2}
            />
            {showValues && val > 0 && (
              <text
                x={(x1 + x2) / 2}
                y={barY - 10}
                fill={isHighlighted ? theme.colors.textPrimary : theme.colors.textSecondary}
                fontSize={18}
                fontWeight={600}
                textAnchor="middle"
                opacity={Math.min(1, progress * 2)}
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {formatNum(displayVal, resolvedDecimals)}
                {resolvedMetric === 'frequency' ? '%' : ''}
              </text>
            )}
            {intervalNotation && (
              <text
                x={(x1 + x2) / 2}
                y={padTop + plotH + 30}
                fill={theme.colors.textSecondary}
                fontSize={16}
                textAnchor="middle"
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {bin.label ?? `[${formatNum(bin.from)}; ${formatNum(bin.to)})`}
              </text>
            )}
          </g>
        );
      })}

      {/* Frequency Polygon */}
      {polygonData && (
        <g>
          <path
            d={polygonData.d}
            fill="none"
            stroke={resolvedPolygonColor}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={polygonData.length || 1}
            strokeDashoffset={(polygonData.length || 1) * (1 - overlayProgress)}
          />
          {polygonData.pts.map((pt, idx) => {
            const thresh = computedBins.length > 1 ? idx / (computedBins.length - 1) : 0;
            return (
              <circle
                key={`poly-pt-${idx}`}
                cx={pt.x}
                cy={pt.y}
                r={5.5}
                fill={resolvedPolygonColor}
                stroke={theme.colors.background}
                strokeWidth={2}
                opacity={overlayProgress >= thresh ? 1 : 0}
              />
            );
          })}
        </g>
      )}

      {/* Cumulative Ogive */}
      {ogiveData && (
        <g>
          <path
            d={ogiveData.d}
            fill="none"
            stroke={resolvedOgiveColor}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={ogiveData.length || 1}
            strokeDashoffset={(ogiveData.length || 1) * (1 - overlayProgress)}
          />
          {ogiveData.pts.map((pt, idx) => {
            const thresh = ogiveData.pts.length > 1 ? idx / (ogiveData.pts.length - 1) : 0;
            return (
              <circle
                key={`og-pt-${idx}`}
                cx={pt.x}
                cy={pt.y}
                r={5}
                fill={resolvedOgiveColor}
                stroke={theme.colors.background}
                strokeWidth={2}
                opacity={overlayProgress >= thresh ? 1 : 0}
              />
            );
          })}
        </g>
      )}

      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={padLeft + plotW}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />

      {/* Continuous Boundary Ticks */}
      {!intervalNotation &&
        xBoundaries.map((bv, idx) => {
          const x = toSvgX(bv);
          return (
            <g key={`xb-${idx}-${bv}`}>
              <line
                x1={x}
                y1={padTop + plotH}
                x2={x}
                y2={padTop + plotH + 7}
                stroke={theme.colors.axis}
                strokeWidth={2}
              />
              <text
                x={x}
                y={padTop + plotH + 28}
                fill={theme.colors.textSecondary}
                fontSize={18}
                textAnchor="middle"
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {formatNum(bv)}
              </text>
            </g>
          );
        })}

      {/* Axis Labels */}
      {xLabelLatex ? (
        <SvgLatex
          latex={xLabelLatex}
          x={padLeft + plotW / 2}
          y={height - 22}
          fontSize={20}
          color={theme.colors.textSecondary}
        />
      ) : (
        xLabel && (
          <text
            x={padLeft + plotW / 2}
            y={height - 16}
            fill={theme.colors.textSecondary}
            fontSize={20}
            fontWeight={600}
            textAnchor="middle"
          >
            {xLabel}
          </text>
        )
      )}

      {yLabelLatex ? (
        <SvgLatex
          latex={yLabelLatex}
          x={26}
          y={padTop + plotH / 2}
          fontSize={20}
          color={theme.colors.textSecondary}
          rotation={-90}
        />
      ) : (
        <text
          x={26}
          y={padTop + plotH / 2}
          fill={theme.colors.textSecondary}
          fontSize={20}
          fontWeight={600}
          textAnchor="middle"
          transform={`rotate(-90 26 ${padTop + plotH / 2})`}
        >
          {autoYAxisLabel}
        </text>
      )}
    </svg>
  );
};
