var e=`import React, {useMemo} from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {\r
  computeLinearRegression,\r
  computePolylineLength,\r
  computeQuadraticRegression,\r
  mapDomainToSvg,\r
  MotionTimingProps,\r
  niceTickValues,\r
  Point2D,\r
  sampleCurveSegments,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type RegressionType = 'none' | 'linear' | 'quadratic' | 'exponential';\r
\r
export interface ScatterPoint {\r
  x: number;\r
  y: number;\r
  xErr?: number;\r
  yErr?: number;\r
  label?: string;\r
  labelLatex?: string;\r
  color?: string;\r
  radius?: number;\r
}\r
\r
export interface ScatterSeries {\r
  id: string;\r
  label: string;\r
  labelLatex?: string;\r
  color?: string;\r
  points: ScatterPoint[];\r
  regression?: RegressionType;\r
  showResiduals?: boolean;\r
  showConfidenceBand?: boolean;\r
}\r
\r
export interface ScatterRegressionChartProps extends MotionTimingProps {\r
  /** Shorthand single-series point list. */\r
  points?: ScatterPoint[];\r
  /** Multi-series experimental or statistical datasets. */\r
  series?: ScatterSeries[];\r
  regression?: RegressionType;\r
  xDomain?: [number, number];\r
  yDomain?: [number, number];\r
  title?: string;\r
  xLabel?: string;\r
  xLabelLatex?: string;\r
  yLabel?: string;\r
  yLabelLatex?: string;\r
  showEquation?: boolean;\r
  showR2?: boolean;\r
  showResiduals?: boolean;\r
  showConfidenceBand?: boolean;\r
  showLegend?: boolean;\r
  decimalPlaces?: number;\r
  width?: number;\r
  height?: number;\r
  /** Stagger interval between scatter points in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  pointStaggerFrames?: number;\r
  /** @deprecated Use \`durationFrames\` instead. */\r
  regressionDuration?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface ComputedRegression {\r
  type: RegressionType;\r
  predict: (x: number) => number;\r
  r2: number;\r
  rmse: number;\r
  equationLatex: string;\r
}\r
\r
const fmtCoeff = (v: number, decimals: number): string => {\r
  if (!Number.isFinite(v)) return '0';\r
  const rounded = Number(v.toFixed(decimals));\r
  return String(rounded);\r
};\r
\r
const fmtSignedTerm = (v: number, decimals: number): string => {\r
  const absVal = Math.abs(Number(v.toFixed(decimals)));\r
  return v >= 0 ? \`+ \${absVal}\` : \`- \${absVal}\`;\r
};\r
\r
const fitRegression = (\r
  pts: readonly ScatterPoint[],\r
  type: RegressionType,\r
  decimals: number\r
): ComputedRegression | null => {\r
  if (type === 'none' || pts.length < 2) {\r
    return null;\r
  }\r
\r
  if (type === 'linear') {\r
    const res = computeLinearRegression(pts);\r
    const signIntercept = fmtSignedTerm(res.intercept, decimals);\r
    return {\r
      type,\r
      predict: (x) => res.slope * x + res.intercept,\r
      r2: res.r2,\r
      rmse: res.rmse,\r
      equationLatex: \`\\\\hat{y} = \${fmtCoeff(res.slope, decimals)}x \${signIntercept}\`,\r
    };\r
  }\r
\r
  if (type === 'quadratic') {\r
    const res = computeQuadraticRegression(pts);\r
    return {\r
      type,\r
      predict: (x) => res.a * x * x + res.b * x + res.c,\r
      r2: res.r2,\r
      rmse: res.rmse,\r
      equationLatex: \`\\\\hat{y} = \${fmtCoeff(res.a, decimals)}x^2 \${fmtSignedTerm(res.b, decimals)}x \${fmtSignedTerm(res.c, decimals)}\`,\r
    };\r
  }\r
\r
  // Exponential: y = a * e^(b*x) => ln(y) = ln(a) + b*x\r
  const posPts = pts.filter((p) => p.y > 0);\r
  if (posPts.length < 2) {\r
    const res = computeLinearRegression(pts);\r
    return {\r
      type: 'linear',\r
      predict: (x) => res.slope * x + res.intercept,\r
      r2: res.r2,\r
      rmse: res.rmse,\r
      equationLatex: \`\\\\hat{y} = \${fmtCoeff(res.slope, decimals)}x \${fmtSignedTerm(res.intercept, decimals)}\`,\r
    };\r
  }\r
  const logPts: Point2D[] = posPts.map((p) => ({x: p.x, y: Math.log(p.y)}));\r
  const lin = computeLinearRegression(logPts);\r
  const a = Math.exp(lin.intercept);\r
  const b = lin.slope;\r
  const meanY = posPts.reduce((acc, p) => acc + p.y, 0) / posPts.length;\r
  let sse = 0;\r
  let syy = 0;\r
  for (const p of posPts) {\r
    const pred = a * Math.exp(b * p.x);\r
    sse += (p.y - pred) * (p.y - pred);\r
    syy += (p.y - meanY) * (p.y - meanY);\r
  }\r
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;\r
  const rmse = Math.sqrt(sse / Math.max(1, posPts.length - 2));\r
\r
  return {\r
    type: 'exponential',\r
    predict: (x) => a * Math.exp(b * x),\r
    r2,\r
    rmse,\r
    equationLatex: \`\\\\hat{y} = \${fmtCoeff(a, decimals)}e^{\${fmtCoeff(b, decimals)}x}\`,\r
  };\r
};\r
\r
const formatTick = (val: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  const rounded = Number(val.toPrecision(6));\r
  if (Math.abs(rounded) < 1e-9) return '0';\r
  return String(Number(rounded.toFixed(3)));\r
};\r
\r
export const ScatterRegressionChart: React.FC<ScatterRegressionChartProps> = ({\r
  points,\r
  series,\r
  regression = 'linear',\r
  xDomain,\r
  yDomain,\r
  title,\r
  xLabel,\r
  xLabelLatex,\r
  yLabel,\r
  yLabelLatex,\r
  showEquation = true,\r
  showR2 = true,\r
  showResiduals = false,\r
  showConfidenceBand = false,\r
  showLegend = true,\r
  decimalPlaces = 2,\r
  width = 1080,\r
  height = 660,\r
  delayFrames = 0,\r
  staggerFrames,\r
  pointStaggerFrames = 3,\r
  durationFrames,\r
  regressionDuration = 30,\r
  ariaLabel = 'Experimental scatter and regression chart',\r
  style,\r
}) => {\r
  const resolvedStagger = staggerFrames ?? pointStaggerFrames;\r
  const resolvedDuration = durationFrames ?? regressionDuration;\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const resolvedSeries: ScatterSeries[] = useMemo(() => {\r
    const palette = [\r
      theme.colors.accent,\r
      theme.colors.warning,\r
      theme.colors.success,\r
      theme.colors.seriesPalette[1] ?? theme.colors.danger,\r
    ];\r
    if (series && series.length > 0) {\r
      return series.map((s, idx) => ({\r
        ...s,\r
        color: s.color ?? palette[idx % palette.length],\r
        regression: s.regression ?? regression,\r
        showResiduals: s.showResiduals ?? showResiduals,\r
        showConfidenceBand: s.showConfidenceBand ?? showConfidenceBand,\r
      }));\r
    }\r
    return [\r
      {\r
        id: 'default',\r
        label: 'Số liệu đo',\r
        color: theme.colors.accent,\r
        points: points ?? [],\r
        regression,\r
        showResiduals,\r
        showConfidenceBand,\r
      },\r
    ];\r
  }, [series, points, regression, showResiduals, showConfidenceBand, theme.colors]);\r
\r
  const allPoints = useMemo(\r
    () => resolvedSeries.flatMap((s) => s.points),\r
    [resolvedSeries]\r
  );\r
\r
  const resolvedXDomain: [number, number] = useMemo(() => {\r
    if (xDomain) return xDomain;\r
    if (allPoints.length === 0) return [0, 10];\r
    const xs = allPoints.flatMap((p) => [p.x - (p.xErr ?? 0), p.x + (p.xErr ?? 0)]);\r
    const minX = Math.min(...xs);\r
    const maxX = Math.max(...xs);\r
    const pad = Math.max(1e-3, (maxX - minX) * 0.12);\r
    return [minX - pad, maxX + pad];\r
  }, [xDomain, allPoints]);\r
\r
  const resolvedYDomain: [number, number] = useMemo(() => {\r
    if (yDomain) return yDomain;\r
    if (allPoints.length === 0) return [0, 10];\r
    const ys = allPoints.flatMap((p) => [p.y - (p.yErr ?? 0), p.y + (p.yErr ?? 0)]);\r
    const minY = Math.min(...ys);\r
    const maxY = Math.max(...ys);\r
    const pad = Math.max(1e-3, (maxY - minY) * 0.16);\r
    return [minY - pad, maxY + pad];\r
  }, [yDomain, allPoints]);\r
\r
  const hasTitle = Boolean(title);\r
  const displayLegend = showLegend && resolvedSeries.length > 1;\r
  const padLeft = yLabel || yLabelLatex ? 102 : 84;\r
  const padRight = 48;\r
  const padTop = (hasTitle ? 48 : 16) + (displayLegend ? 38 : 18);\r
  const padBottom = xLabel || xLabelLatex ? 94 : 70;\r
  const plotW = width - padLeft - padRight;\r
  const plotH = height - padTop - padBottom;\r
\r
  const toSvgX = (x: number) =>\r
    mapDomainToSvg(x, resolvedXDomain, [padLeft, padLeft + plotW]);\r
  const toSvgY = (y: number) =>\r
    mapDomainToSvg(y, resolvedYDomain, [padTop + plotH, padTop]);\r
\r
  const xTicks = useMemo(() => niceTickValues(resolvedXDomain, 6), [resolvedXDomain]);\r
  const yTicks = useMemo(() => niceTickValues(resolvedYDomain, 5), [resolvedYDomain]);\r
\r
  const preparedSeries = useMemo(() => {\r
    return resolvedSeries.map((s) => {\r
      const regType = s.regression ?? 'none';\r
      const fit = fitRegression(s.points, regType, decimalPlaces);\r
      let curveSegments: Point2D[][] = [];\r
      let totalCurveLen = 0;\r
      let bandPoints = '';\r
\r
      if (fit && s.points.length >= 2) {\r
        const xs = s.points.map((p) => p.x);\r
        const span = resolvedXDomain[1] - resolvedXDomain[0];\r
        const minFitX = Math.max(resolvedXDomain[0], Math.min(...xs) - span * 0.04);\r
        const maxFitX = Math.min(resolvedXDomain[1], Math.max(...xs) + span * 0.04);\r
        curveSegments = sampleCurveSegments(\r
          fit.predict,\r
          minFitX,\r
          maxFitX,\r
          90,\r
          resolvedYDomain,\r
          toSvgX,\r
          toSvgY\r
        );\r
        totalCurveLen = curveSegments.reduce(\r
          (acc, seg) => acc + computePolylineLength(seg),\r
          0\r
        );\r
\r
        if (s.showConfidenceBand && fit.rmse > 0) {\r
          const upper: string[] = [];\r
          const lower: string[] = [];\r
          const bandSteps = 32;\r
          for (let i = 0; i <= bandSteps; i++) {\r
            const xVal = minFitX + ((maxFitX - minFitX) * i) / bandSteps;\r
            const yPred = fit.predict(xVal);\r
            const sx = toSvgX(xVal);\r
            const syUp = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred + fit.rmse)));\r
            const syLo = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred - fit.rmse)));\r
            upper.push(\`\${sx.toFixed(1)},\${syUp.toFixed(1)}\`);\r
            lower.unshift(\`\${sx.toFixed(1)},\${syLo.toFixed(1)}\`);\r
          }\r
          bandPoints = [...upper, ...lower].join(' ');\r
        }\r
      }\r
\r
      return {\r
        ...s,\r
        fit,\r
        curveSegments,\r
        totalCurveLen,\r
        bandPoints,\r
      };\r
    });\r
  }, [resolvedSeries, resolvedXDomain, resolvedYDomain, decimalPlaces, width, height, padTop, padLeft, padRight, padBottom]);\r
\r
  const maxPointsInSeries = Math.max(0, ...resolvedSeries.map((s) => s.points.length));\r
  const regStartFrame = delayFrames + maxPointsInSeries * resolvedStagger + 6;\r
  const regProgress =\r
    resolvedDuration > 0\r
      ? interpolate(frame - regStartFrame, [0, resolvedDuration], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : frame >= regStartFrame\r
        ? 1\r
        : 0;\r
\r
  const badgeFits = preparedSeries.filter((s) => s.fit && (showEquation || showR2));\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {title && (\r
        <text\r
          x={width / 2}\r
          y={34}\r
          fill={theme.colors.textPrimary}\r
          fontSize={26}\r
          fontWeight={700}\r
          textAnchor="middle"\r
        >\r
          {title}\r
        </text>\r
      )}\r
\r
      {/* Multi-series Legend */}\r
      {displayLegend && (\r
        <g transform={\`translate(\${padLeft}, \${hasTitle ? 54 : 18})\`}>\r
          {resolvedSeries.map((s, idx) => (\r
            <g key={\`sleg-\${s.id}\`} transform={\`translate(\${idx * 220}, 0)\`}>\r
              <circle cx={8} cy={12} r={6} fill={s.color} />\r
              <text x={22} y={18} fill={theme.colors.textPrimary} fontSize={18} fontWeight={600}>\r
                {s.label}\r
              </text>\r
            </g>\r
          ))}\r
        </g>\r
      )}\r
\r
      {/* Grid Lines & Ticks */}\r
      {yTicks.map((tv) => {\r
        const y = toSvgY(tv);\r
        if (y < padTop || y > padTop + plotH) return null;\r
        return (\r
          <g key={\`sy-\${tv}\`}>\r
            <line\r
              x1={padLeft}\r
              y1={y}\r
              x2={padLeft + plotW}\r
              y2={y}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
            <text\r
              x={padLeft - 12}\r
              y={y + 6}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              textAnchor="end"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {formatTick(tv)}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {xTicks.map((tv) => {\r
        const x = toSvgX(tv);\r
        if (x < padLeft || x > padLeft + plotW) return null;\r
        return (\r
          <g key={\`sx-\${tv}\`}>\r
            <line\r
              x1={x}\r
              y1={padTop}\r
              x2={x}\r
              y2={padTop + plotH}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
            <text\r
              x={x}\r
              y={padTop + plotH + 28}\r
              fill={theme.colors.textMuted}\r
              fontSize={18}\r
              textAnchor="middle"\r
              style={{fontVariantNumeric: 'tabular-nums'}}\r
            >\r
              {formatTick(tv)}\r
            </text>\r
          </g>\r
        );\r
      })}\r
\r
      {/* Axes */}\r
      <line\r
        x1={padLeft}\r
        y1={padTop}\r
        x2={padLeft}\r
        y2={padTop + plotH}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
      <line\r
        x1={padLeft}\r
        y1={padTop + plotH}\r
        x2={padLeft + plotW}\r
        y2={padTop + plotH}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* Confidence Bands & Regression Curves */}\r
      {preparedSeries.map((s) => (\r
        <g key={\`reg-\${s.id}\`}>\r
          {s.bandPoints && (\r
            <polygon\r
              points={s.bandPoints}\r
              fill={s.color}\r
              fillOpacity={0.14 * regProgress}\r
            />\r
          )}\r
          {s.showResiduals &&\r
            s.fit &&\r
            s.points.map((pt, pIdx) => {\r
              const px = toSvgX(pt.x);\r
              const py = toSvgY(pt.y);\r
              const pyHat = toSvgY(s.fit!.predict(pt.x));\r
              return (\r
                <line\r
                  key={\`res-\${s.id}-\${pIdx}\`}\r
                  x1={px}\r
                  y1={py}\r
                  x2={px}\r
                  y2={pyHat}\r
                  stroke={theme.colors.danger}\r
                  strokeWidth={1.8}\r
                  strokeDasharray="4 3"\r
                  opacity={regProgress * 0.8}\r
                />\r
              );\r
            })}\r
          {s.curveSegments.map((seg, segIdx) => {\r
            const d = seg\r
              .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
              .join(' ');\r
            const len = computePolylineLength(seg) || 1;\r
            return (\r
              <path\r
                key={\`rc-\${s.id}-\${segIdx}\`}\r
                d={d}\r
                fill="none"\r
                stroke={s.color}\r
                strokeWidth={3.5}\r
                strokeLinecap="round"\r
                strokeDasharray={len}\r
                strokeDashoffset={len * (1 - regProgress)}\r
              />\r
            );\r
          })}\r
        </g>\r
      ))}\r
\r
      {/* Experimental Points & Error Bars */}\r
      {resolvedSeries.map((s) =>\r
        s.points.map((pt, pIdx) => {\r
          const localFrame = Math.max(0, frame - delayFrames - pIdx * resolvedStagger);\r
          const pop = Math.max(\r
            0,\r
            spring({\r
              frame: localFrame,\r
              fps,\r
              config: {damping: 16, stiffness: 150},\r
            })\r
          );\r
          const sx = toSvgX(pt.x);\r
          const sy = toSvgY(pt.y);\r
          const ptColor = pt.color ?? s.color ?? theme.colors.accent;\r
          const r = (pt.radius ?? 6.5) * Math.min(1, pop);\r
\r
          const xErrPx = pt.xErr ? Math.abs(toSvgX(pt.x + pt.xErr) - sx) : 0;\r
          const yErrPx = pt.yErr ? Math.abs(toSvgY(pt.y + pt.yErr) - sy) : 0;\r
\r
          return (\r
            <g key={\`pt-\${s.id}-\${pIdx}\`} opacity={Math.min(1, pop * 1.4)}>\r
              {/* X Error Bar */}\r
              {xErrPx > 0 && (\r
                <g stroke={ptColor} strokeWidth={2} strokeOpacity={0.75}>\r
                  <line x1={sx - xErrPx * pop} y1={sy} x2={sx + xErrPx * pop} y2={sy} />\r
                  <line x1={sx - xErrPx * pop} y1={sy - 5} x2={sx - xErrPx * pop} y2={sy + 5} />\r
                  <line x1={sx + xErrPx * pop} y1={sy - 5} x2={sx + xErrPx * pop} y2={sy + 5} />\r
                </g>\r
              )}\r
              {/* Y Error Bar */}\r
              {yErrPx > 0 && (\r
                <g stroke={ptColor} strokeWidth={2} strokeOpacity={0.75}>\r
                  <line x1={sx} y1={sy - yErrPx * pop} x2={sx} y2={sy + yErrPx * pop} />\r
                  <line x1={sx - 5} y1={sy - yErrPx * pop} x2={sx + 5} y2={sy - yErrPx * pop} />\r
                  <line x1={sx - 5} y1={sy + yErrPx * pop} x2={sx + 5} y2={sy + yErrPx * pop} />\r
                </g>\r
              )}\r
              <circle\r
                cx={sx}\r
                cy={sy}\r
                r={r}\r
                fill={ptColor}\r
                stroke={theme.colors.background}\r
                strokeWidth={2}\r
              />\r
              {pt.labelLatex ? (\r
                <SvgLatex\r
                  latex={pt.labelLatex}\r
                  x={sx + 10}\r
                  y={sy - 14}\r
                  fontSize={16}\r
                  anchor="start"\r
                  color={theme.colors.textPrimary}\r
                  halo\r
                />\r
              ) : (\r
                pt.label && (\r
                  <text\r
                    x={sx + 10}\r
                    y={sy - 10}\r
                    fill={theme.colors.textPrimary}\r
                    fontSize={16}\r
                    fontWeight={600}\r
                  >\r
                    {pt.label}\r
                  </text>\r
                )\r
              )}\r
            </g>\r
          );\r
        })\r
      )}\r
\r
      {/* Regression Equation Callout Box */}\r
      {badgeFits.length > 0 && (\r
        <g opacity={Math.min(1, regProgress * 1.6)}>\r
          <rect\r
            x={padLeft + 18}\r
            y={padTop + 14}\r
            width={430}\r
            height={badgeFits.length * 38 + 16}\r
            rx={10}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.5}\r
          />\r
          {badgeFits.map((s, idx) => {\r
            const fit = s.fit!;\r
            const eqPart = showEquation ? fit.equationLatex : '';\r
            const r2Part = showR2 ? \`R^2 = \${fit.r2.toFixed(4)}\` : '';\r
            const latexStr = [eqPart, r2Part].filter(Boolean).join(',\\\\quad ');\r
            return (\r
              <g key={\`eq-\${s.id}\`}>\r
                <circle\r
                  cx={padLeft + 36}\r
                  cy={padTop + 40 + idx * 38}\r
                  r={5.5}\r
                  fill={s.color}\r
                />\r
                <SvgLatex\r
                  latex={latexStr}\r
                  x={padLeft + 52}\r
                  y={padTop + 40 + idx * 38}\r
                  fontSize={18}\r
                  anchor="start"\r
                  boxWidth={380}\r
                  color={theme.colors.textPrimary}\r
                />\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Axis Labels */}\r
      {xLabelLatex ? (\r
        <SvgLatex\r
          latex={xLabelLatex}\r
          x={padLeft + plotW / 2}\r
          y={height - 22}\r
          fontSize={20}\r
          color={theme.colors.textSecondary}\r
        />\r
      ) : (\r
        xLabel && (\r
          <text\r
            x={padLeft + plotW / 2}\r
            y={height - 16}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
          >\r
            {xLabel}\r
          </text>\r
        )\r
      )}\r
\r
      {yLabelLatex ? (\r
        <SvgLatex\r
          latex={yLabelLatex}\r
          x={26}\r
          y={padTop + plotH / 2}\r
          fontSize={20}\r
          color={theme.colors.textSecondary}\r
          rotation={-90}\r
        />\r
      ) : (\r
        yLabel && (\r
          <text\r
            x={26}\r
            y={padTop + plotH / 2}\r
            fill={theme.colors.textSecondary}\r
            fontSize={20}\r
            fontWeight={600}\r
            textAnchor="middle"\r
            transform={\`rotate(-90 26 \${padTop + plotH / 2})\`}\r
          >\r
            {yLabel}\r
          </text>\r
        )\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};