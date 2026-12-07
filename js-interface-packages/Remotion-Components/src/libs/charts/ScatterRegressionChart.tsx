import React, {useMemo} from 'react';
import {interpolate, spring} from 'remotion';
import {
  computeLinearRegression,
  computePolylineLength,
  computeQuadraticRegression,
  mapDomainToSvg,
  MotionTimingProps,
  niceTickValues,
  Point2D,
  sampleCurveSegments,
  SvgLatex,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';

export type RegressionType = 'none' | 'linear' | 'quadratic' | 'exponential';

export interface ScatterPoint {
  x: number;
  y: number;
  xErr?: number;
  yErr?: number;
  label?: string;
  labelLatex?: string;
  color?: string;
  radius?: number;
}

export interface ScatterSeries {
  id: string;
  label: string;
  labelLatex?: string;
  color?: string;
  points: ScatterPoint[];
  regression?: RegressionType;
  showResiduals?: boolean;
  showConfidenceBand?: boolean;
}

export interface ScatterRegressionChartProps extends MotionTimingProps {
  /** Shorthand single-series point list. */
  points?: ScatterPoint[];
  /** Multi-series experimental or statistical datasets. */
  series?: ScatterSeries[];
  regression?: RegressionType;
  xDomain?: [number, number];
  yDomain?: [number, number];
  title?: string;
  xLabel?: string;
  xLabelLatex?: string;
  yLabel?: string;
  yLabelLatex?: string;
  showEquation?: boolean;
  showR2?: boolean;
  showResiduals?: boolean;
  showConfidenceBand?: boolean;
  showLegend?: boolean;
  decimalPlaces?: number;
  width?: number;
  height?: number;
  /** Stagger interval between scatter points in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  pointStaggerFrames?: number;
  /** @deprecated Use `durationFrames` instead. */
  regressionDuration?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface ComputedRegression {
  type: RegressionType;
  predict: (x: number) => number;
  r2: number;
  rmse: number;
  equationLatex: string;
}

const fmtCoeff = (v: number, decimals: number): string => {
  if (!Number.isFinite(v)) return '0';
  const rounded = Number(v.toFixed(decimals));
  return String(rounded);
};

const fmtSignedTerm = (v: number, decimals: number): string => {
  const absVal = Math.abs(Number(v.toFixed(decimals)));
  return v >= 0 ? `+ ${absVal}` : `- ${absVal}`;
};

const fitRegression = (
  pts: readonly ScatterPoint[],
  type: RegressionType,
  decimals: number
): ComputedRegression | null => {
  if (type === 'none' || pts.length < 2) {
    return null;
  }

  if (type === 'linear') {
    const res = computeLinearRegression(pts);
    const signIntercept = fmtSignedTerm(res.intercept, decimals);
    return {
      type,
      predict: (x) => res.slope * x + res.intercept,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.slope, decimals)}x ${signIntercept}`,
    };
  }

  if (type === 'quadratic') {
    const res = computeQuadraticRegression(pts);
    return {
      type,
      predict: (x) => res.a * x * x + res.b * x + res.c,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.a, decimals)}x^2 ${fmtSignedTerm(res.b, decimals)}x ${fmtSignedTerm(res.c, decimals)}`,
    };
  }

  // Exponential: y = a * e^(b*x) => ln(y) = ln(a) + b*x
  const posPts = pts.filter((p) => p.y > 0);
  if (posPts.length < 2) {
    const res = computeLinearRegression(pts);
    return {
      type: 'linear',
      predict: (x) => res.slope * x + res.intercept,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.slope, decimals)}x ${fmtSignedTerm(res.intercept, decimals)}`,
    };
  }
  const logPts: Point2D[] = posPts.map((p) => ({x: p.x, y: Math.log(p.y)}));
  const lin = computeLinearRegression(logPts);
  const a = Math.exp(lin.intercept);
  const b = lin.slope;
  const meanY = posPts.reduce((acc, p) => acc + p.y, 0) / posPts.length;
  let sse = 0;
  let syy = 0;
  for (const p of posPts) {
    const pred = a * Math.exp(b * p.x);
    sse += (p.y - pred) * (p.y - pred);
    syy += (p.y - meanY) * (p.y - meanY);
  }
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, posPts.length - 2));

  return {
    type: 'exponential',
    predict: (x) => a * Math.exp(b * x),
    r2,
    rmse,
    equationLatex: `\\hat{y} = ${fmtCoeff(a, decimals)}e^{${fmtCoeff(b, decimals)}x}`,
  };
};

const formatTick = (val: number): string => {
  if (!Number.isFinite(val)) return '0';
  const rounded = Number(val.toPrecision(6));
  if (Math.abs(rounded) < 1e-9) return '0';
  return String(Number(rounded.toFixed(3)));
};

export const ScatterRegressionChart: React.FC<ScatterRegressionChartProps> = ({
  points,
  series,
  regression = 'linear',
  xDomain,
  yDomain,
  title,
  xLabel,
  xLabelLatex,
  yLabel,
  yLabelLatex,
  showEquation = true,
  showR2 = true,
  showResiduals = false,
  showConfidenceBand = false,
  showLegend = true,
  decimalPlaces = 2,
  width = 1080,
  height = 660,
  delayFrames = 0,
  staggerFrames,
  pointStaggerFrames = 3,
  durationFrames,
  regressionDuration = 30,
  ariaLabel = 'Experimental scatter and regression chart',
  style,
}) => {
  const resolvedStagger = staggerFrames ?? pointStaggerFrames;
  const resolvedDuration = durationFrames ?? regressionDuration;
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedSeries: ScatterSeries[] = useMemo(() => {
    const palette = [
      theme.colors.accent,
      theme.colors.warning,
      theme.colors.success,
      theme.colors.seriesPalette[1] ?? theme.colors.danger,
    ];
    if (series && series.length > 0) {
      return series.map((s, idx) => ({
        ...s,
        color: s.color ?? palette[idx % palette.length],
        regression: s.regression ?? regression,
        showResiduals: s.showResiduals ?? showResiduals,
        showConfidenceBand: s.showConfidenceBand ?? showConfidenceBand,
      }));
    }
    return [
      {
        id: 'default',
        label: 'Số liệu đo',
        color: theme.colors.accent,
        points: points ?? [],
        regression,
        showResiduals,
        showConfidenceBand,
      },
    ];
  }, [series, points, regression, showResiduals, showConfidenceBand, theme.colors]);

  const allPoints = useMemo(
    () => resolvedSeries.flatMap((s) => s.points),
    [resolvedSeries]
  );

  const resolvedXDomain: [number, number] = useMemo(() => {
    if (xDomain) return xDomain;
    if (allPoints.length === 0) return [0, 10];
    const xs = allPoints.flatMap((p) => [p.x - (p.xErr ?? 0), p.x + (p.xErr ?? 0)]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const pad = Math.max(1e-3, (maxX - minX) * 0.12);
    return [minX - pad, maxX + pad];
  }, [xDomain, allPoints]);

  const resolvedYDomain: [number, number] = useMemo(() => {
    if (yDomain) return yDomain;
    if (allPoints.length === 0) return [0, 10];
    const ys = allPoints.flatMap((p) => [p.y - (p.yErr ?? 0), p.y + (p.yErr ?? 0)]);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const pad = Math.max(1e-3, (maxY - minY) * 0.16);
    return [minY - pad, maxY + pad];
  }, [yDomain, allPoints]);

  const hasTitle = Boolean(title);
  const displayLegend = showLegend && resolvedSeries.length > 1;
  const padLeft = yLabel || yLabelLatex ? 102 : 84;
  const padRight = 48;
  const padTop = (hasTitle ? 48 : 16) + (displayLegend ? 38 : 18);
  const padBottom = xLabel || xLabelLatex ? 94 : 70;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toSvgX = (x: number) =>
    mapDomainToSvg(x, resolvedXDomain, [padLeft, padLeft + plotW]);
  const toSvgY = (y: number) =>
    mapDomainToSvg(y, resolvedYDomain, [padTop + plotH, padTop]);

  const xTicks = useMemo(() => niceTickValues(resolvedXDomain, 6), [resolvedXDomain]);
  const yTicks = useMemo(() => niceTickValues(resolvedYDomain, 5), [resolvedYDomain]);

  const preparedSeries = useMemo(() => {
    return resolvedSeries.map((s) => {
      const regType = s.regression ?? 'none';
      const fit = fitRegression(s.points, regType, decimalPlaces);
      let curveSegments: Point2D[][] = [];
      let totalCurveLen = 0;
      let bandPoints = '';

      if (fit && s.points.length >= 2) {
        const xs = s.points.map((p) => p.x);
        const span = resolvedXDomain[1] - resolvedXDomain[0];
        const minFitX = Math.max(resolvedXDomain[0], Math.min(...xs) - span * 0.04);
        const maxFitX = Math.min(resolvedXDomain[1], Math.max(...xs) + span * 0.04);
        curveSegments = sampleCurveSegments(
          fit.predict,
          minFitX,
          maxFitX,
          90,
          resolvedYDomain,
          toSvgX,
          toSvgY
        );
        totalCurveLen = curveSegments.reduce(
          (acc, seg) => acc + computePolylineLength(seg),
          0
        );

        if (s.showConfidenceBand && fit.rmse > 0) {
          const upper: string[] = [];
          const lower: string[] = [];
          const bandSteps = 32;
          for (let i = 0; i <= bandSteps; i++) {
            const xVal = minFitX + ((maxFitX - minFitX) * i) / bandSteps;
            const yPred = fit.predict(xVal);
            const sx = toSvgX(xVal);
            const syUp = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred + fit.rmse)));
            const syLo = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred - fit.rmse)));
            upper.push(`${sx.toFixed(1)},${syUp.toFixed(1)}`);
            lower.unshift(`${sx.toFixed(1)},${syLo.toFixed(1)}`);
          }
          bandPoints = [...upper, ...lower].join(' ');
        }
      }

      return {
        ...s,
        fit,
        curveSegments,
        totalCurveLen,
        bandPoints,
      };
    });
  }, [resolvedSeries, resolvedXDomain, resolvedYDomain, decimalPlaces, width, height, padTop, padLeft, padRight, padBottom]);

  const maxPointsInSeries = Math.max(0, ...resolvedSeries.map((s) => s.points.length));
  const regStartFrame = delayFrames + maxPointsInSeries * resolvedStagger + 6;
  const regProgress =
    resolvedDuration > 0
      ? interpolate(frame - regStartFrame, [0, resolvedDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= regStartFrame
        ? 1
        : 0;

  const badgeFits = preparedSeries.filter((s) => s.fit && (showEquation || showR2));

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
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {title && (
        <text
          x={width / 2}
          y={34}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={700}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {/* Multi-series Legend */}
      {displayLegend && (
        <g transform={`translate(${padLeft}, ${hasTitle ? 54 : 18})`}>
          {resolvedSeries.map((s, idx) => (
            <g key={`sleg-${s.id}`} transform={`translate(${idx * 220}, 0)`}>
              <circle cx={8} cy={12} r={6} fill={s.color} />
              <text x={22} y={18} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>
                {s.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* Grid Lines & Ticks */}
      {yTicks.map((tv) => {
        const y = toSvgY(tv);
        if (y < padTop || y > padTop + plotH) return null;
        return (
          <g key={`sy-${tv}`}>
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
              fill={theme.colors.textMuted}
              fontSize={18}
              textAnchor="end"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatTick(tv)}
            </text>
          </g>
        );
      })}

      {xTicks.map((tv) => {
        const x = toSvgX(tv);
        if (x < padLeft || x > padLeft + plotW) return null;
        return (
          <g key={`sx-${tv}`}>
            <line
              x1={x}
              y1={padTop}
              x2={x}
              y2={padTop + plotH}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
            <text
              x={x}
              y={padTop + plotH + 28}
              fill={theme.colors.textMuted}
              fontSize={18}
              textAnchor="middle"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatTick(tv)}
            </text>
          </g>
        );
      })}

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

      {/* Confidence Bands & Regression Curves */}
      {preparedSeries.map((s) => (
        <g key={`reg-${s.id}`}>
          {s.bandPoints && (
            <polygon
              points={s.bandPoints}
              fill={s.color}
              fillOpacity={0.14 * regProgress}
            />
          )}
          {s.showResiduals &&
            s.fit &&
            s.points.map((pt, pIdx) => {
              const px = toSvgX(pt.x);
              const py = toSvgY(pt.y);
              const pyHat = toSvgY(s.fit!.predict(pt.x));
              return (
                <line
                  key={`res-${s.id}-${pIdx}`}
                  x1={px}
                  y1={py}
                  x2={px}
                  y2={pyHat}
                  stroke={theme.colors.danger}
                  strokeWidth={1.8}
                  strokeDasharray="4 3"
                  opacity={regProgress * 0.8}
                />
              );
            })}
          {s.curveSegments.map((seg, segIdx) => {
            const d = seg
              .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
              .join(' ');
            const len = computePolylineLength(seg) || 1;
            return (
              <path
                key={`rc-${s.id}-${segIdx}`}
                d={d}
                fill="none"
                stroke={s.color}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - regProgress)}
              />
            );
          })}
        </g>
      ))}

      {/* Experimental Points & Error Bars */}
      {resolvedSeries.map((s) =>
        s.points.map((pt, pIdx) => {
          const localFrame = Math.max(0, frame - delayFrames - pIdx * resolvedStagger);
          const pop = Math.max(
            0,
            spring({
              frame: localFrame,
              fps,
              config: {damping: 16, stiffness: 150},
            })
          );
          const sx = toSvgX(pt.x);
          const sy = toSvgY(pt.y);
          const ptColor = pt.color ?? s.color ?? theme.colors.accent;
          const r = (pt.radius ?? 6.5) * Math.min(1, pop);

          const xErrPx = pt.xErr ? Math.abs(toSvgX(pt.x + pt.xErr) - sx) : 0;
          const yErrPx = pt.yErr ? Math.abs(toSvgY(pt.y + pt.yErr) - sy) : 0;

          return (
            <g key={`pt-${s.id}-${pIdx}`} opacity={Math.min(1, pop * 1.4)}>
              {/* X Error Bar */}
              {xErrPx > 0 && (
                <g stroke={ptColor} strokeWidth={2} strokeOpacity={0.75}>
                  <line x1={sx - xErrPx * pop} y1={sy} x2={sx + xErrPx * pop} y2={sy} />
                  <line x1={sx - xErrPx * pop} y1={sy - 5} x2={sx - xErrPx * pop} y2={sy + 5} />
                  <line x1={sx + xErrPx * pop} y1={sy - 5} x2={sx + xErrPx * pop} y2={sy + 5} />
                </g>
              )}
              {/* Y Error Bar */}
              {yErrPx > 0 && (
                <g stroke={ptColor} strokeWidth={2} strokeOpacity={0.75}>
                  <line x1={sx} y1={sy - yErrPx * pop} x2={sx} y2={sy + yErrPx * pop} />
                  <line x1={sx - 5} y1={sy - yErrPx * pop} x2={sx + 5} y2={sy - yErrPx * pop} />
                  <line x1={sx - 5} y1={sy + yErrPx * pop} x2={sx + 5} y2={sy + yErrPx * pop} />
                </g>
              )}
              <circle
                cx={sx}
                cy={sy}
                r={r}
                fill={ptColor}
                stroke={theme.colors.background}
                strokeWidth={2}
              />
              {pt.labelLatex ? (
                <SvgLatex
                  latex={pt.labelLatex}
                  x={sx + 10}
                  y={sy - 14}
                  fontSize={16}
                  anchor="start"
                  color={theme.colors.textPrimary}
                  halo
                />
              ) : (
                pt.label && (
                  <text
                    x={sx + 10}
                    y={sy - 10}
                    fill={theme.colors.textPrimary}
                    fontSize={16}
                    fontWeight={600}
                  >
                    {pt.label}
                  </text>
                )
              )}
            </g>
          );
        })
      )}

      {/* Regression Equation Callout Box */}
      {badgeFits.length > 0 && (
        <g opacity={Math.min(1, regProgress * 1.6)}>
          <rect
            x={padLeft + 18}
            y={padTop + 14}
            width={430}
            height={badgeFits.length * 38 + 16}
            rx={10}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.5}
          />
          {badgeFits.map((s, idx) => {
            const fit = s.fit!;
            const eqPart = showEquation ? fit.equationLatex : '';
            const r2Part = showR2 ? `R^2 = ${fit.r2.toFixed(4)}` : '';
            const latexStr = [eqPart, r2Part].filter(Boolean).join(',\\quad ');
            return (
              <g key={`eq-${s.id}`}>
                <circle
                  cx={padLeft + 36}
                  cy={padTop + 40 + idx * 38}
                  r={5.5}
                  fill={s.color}
                />
                <SvgLatex
                  latex={latexStr}
                  x={padLeft + 52}
                  y={padTop + 40 + idx * 38}
                  fontSize={18}
                  anchor="start"
                  boxWidth={380}
                  color={theme.colors.textPrimary}
                />
              </g>
            );
          })}
        </g>
      )}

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
        yLabel && (
          <text
            x={26}
            y={padTop + plotH / 2}
            fill={theme.colors.textSecondary}
            fontSize={20}
            fontWeight={600}
            textAnchor="middle"
            transform={`rotate(-90 26 ${padTop + plotH / 2})`}
          >
            {yLabel}
          </text>
        )
      )}
    </svg>
  );
};
