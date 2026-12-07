var e=`import React, {useMemo} from 'react';\r
import {\r
  mapDomainToSvg,\r
  niceTickValues,\r
  piTickValues,\r
  SvgLatex,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {\r
  computeMathDomains,\r
  ComputeMathDomainsOptions,\r
  CoordinateContext,\r
  CoordinateContextValue,\r
  MathBoundTarget,\r
} from './CoordinateContext';\r
\r
export type TickFormatPreset = 'number' | 'pi' | ((value: number) => string);\r
\r
export interface CoordinatePlaneProps {\r
  children?: React.ReactNode;\r
  xDomain?: [number, number];\r
  yDomain?: [number, number];\r
  targets?: MathBoundTarget | ReadonlyArray<MathBoundTarget>;\r
  domainOptions?: ComputeMathDomainsOptions;\r
  width?: number;\r
  height?: number;\r
  padding?: {\r
    top?: number;\r
    right?: number;\r
    bottom?: number;\r
    left?: number;\r
  };\r
  aspectRatio?: 'auto' | 'equal';\r
  showGrid?: boolean;\r
  showMinorGrid?: boolean;\r
  showArrows?: boolean;\r
  originLabel?: string | false;\r
  clipPlot?: boolean;\r
  xTicks?: number[];\r
  yTicks?: number[];\r
  xStep?: number;\r
  yStep?: number;\r
  xTickFormat?: TickFormatPreset;\r
  yTickFormat?: TickFormatPreset;\r
  xLabel?: string;\r
  yLabel?: string;\r
  axisColor?: string;\r
  gridColor?: string;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface ResolvedTick {\r
  value: number;\r
  latex: string;\r
}\r
\r
const formatNumberTick = (v: number): string => {\r
  const rounded = Number(v.toPrecision(10));\r
  return String(rounded);\r
};\r
\r
const resolveTicks = (\r
  domain: [number, number],\r
  explicitTicks: number[] | undefined,\r
  step: number | undefined,\r
  format: TickFormatPreset\r
): ResolvedTick[] => {\r
  if (explicitTicks) {\r
    return explicitTicks.map((value) => ({\r
      value,\r
      latex:\r
        typeof format === 'function'\r
          ? format(value)\r
          : format === 'pi'\r
            ? String(value)\r
            : formatNumberTick(value),\r
    }));\r
  }\r
\r
  if (format === 'pi') {\r
    return piTickValues(domain, step ?? 0.5);\r
  }\r
\r
  const values = niceTickValues(domain, 7, step);\r
  return values.map((value) => ({\r
    value,\r
    latex: typeof format === 'function' ? format(value) : formatNumberTick(value),\r
  }));\r
};\r
\r
export const CoordinatePlane: React.FC<CoordinatePlaneProps> = ({\r
  children,\r
  xDomain: xDomainProp,\r
  yDomain: yDomainProp,\r
  targets,\r
  domainOptions,\r
  width = 920,\r
  height = 680,\r
  padding,\r
  aspectRatio = 'auto',\r
  showGrid = true,\r
  showMinorGrid = false,\r
  showArrows = true,\r
  originLabel = 'O',\r
  clipPlot = true,\r
  xTicks,\r
  yTicks,\r
  xStep,\r
  yStep,\r
  xTickFormat = 'number',\r
  yTickFormat = 'number',\r
  xLabel = 'x',\r
  yLabel = 'y',\r
  axisColor,\r
  gridColor,\r
  ariaLabel = 'Coordinate plane',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const plotClipId = useSvgId('coord-plot-clip');\r
  const resolvedAxisColor = axisColor ?? theme.colors.axis;\r
  const resolvedGridColor = gridColor ?? theme.colors.grid;\r
  const padLeft = padding?.left ?? 88;\r
  const padRight = padding?.right ?? 64;\r
  const padTop = padding?.top ?? 54;\r
  const padBottom = padding?.bottom ?? 72;\r
\r
  const {xDomain, yDomain} = useMemo(() => {\r
    if (xDomainProp && yDomainProp) {\r
      return {xDomain: xDomainProp, yDomain: yDomainProp};\r
    }\r
    const auto = targets\r
      ? computeMathDomains(targets, {\r
          ...domainOptions,\r
          ...(xDomainProp ? {xDomain: xDomainProp} : {}),\r
        })\r
      : {\r
          xDomain: xDomainProp ?? ([-5, 5] as [number, number]),\r
          yDomain: yDomainProp ?? ([-5, 5] as [number, number]),\r
        };\r
    return {\r
      xDomain: xDomainProp ?? auto.xDomain,\r
      yDomain: yDomainProp ?? auto.yDomain,\r
    };\r
  }, [xDomainProp, yDomainProp, targets, domainOptions]);\r
\r
  const plotBounds = useMemo(() => {\r
    const availW = Math.max(40, width - padLeft - padRight);\r
    const availH = Math.max(40, height - padTop - padBottom);\r
\r
    if (aspectRatio === 'equal') {\r
      const xSpan = Math.max(1e-6, Math.abs(xDomain[1] - xDomain[0]));\r
      const ySpan = Math.max(1e-6, Math.abs(yDomain[1] - yDomain[0]));\r
      const pxPerUnit = Math.min(availW / xSpan, availH / ySpan);\r
      const usedW = xSpan * pxPerUnit;\r
      const usedH = ySpan * pxPerUnit;\r
      const offsetX = padLeft + (availW - usedW) / 2;\r
      const offsetY = padTop + (availH - usedH) / 2;\r
      return {\r
        left: offsetX,\r
        right: offsetX + usedW,\r
        top: offsetY,\r
        bottom: offsetY + usedH,\r
      };\r
    }\r
\r
    return {\r
      left: padLeft,\r
      right: width - padRight,\r
      top: padTop,\r
      bottom: height - padBottom,\r
    };\r
  }, [padLeft, padRight, padTop, padBottom, width, height, aspectRatio, xDomain, yDomain]);\r
\r
  const contextValue = useMemo<CoordinateContextValue>(() => {\r
    const toSvgX = (x: number) => mapDomainToSvg(x, xDomain, [plotBounds.left, plotBounds.right]);\r
    const toSvgY = (y: number) => mapDomainToSvg(y, yDomain, [plotBounds.bottom, plotBounds.top]);\r
    return {\r
      xDomain,\r
      yDomain,\r
      viewBoxWidth: width,\r
      viewBoxHeight: height,\r
      aspectRatio,\r
      plotClipId,\r
      plotBounds,\r
      toSvgX,\r
      toSvgY,\r
    };\r
  }, [xDomain, yDomain, width, height, aspectRatio, plotClipId, plotBounds]);\r
\r
  const {toSvgX, toSvgY} = contextValue;\r
  const resolvedXTicks = useMemo(\r
    () => resolveTicks(xDomain, xTicks, xStep, xTickFormat),\r
    [xDomain, xTicks, xStep, xTickFormat]\r
  );\r
  const resolvedYTicks = useMemo(\r
    () => resolveTicks(yDomain, yTicks, yStep, yTickFormat),\r
    [yDomain, yTicks, yStep, yTickFormat]\r
  );\r
\r
  // Minor grid midpoints between consecutive ticks\r
  const minorXPositions = useMemo(() => {\r
    if (!showMinorGrid || resolvedXTicks.length < 2) {\r
      return [];\r
    }\r
    const pts: number[] = [];\r
    for (let i = 1; i < resolvedXTicks.length; i++) {\r
      pts.push((resolvedXTicks[i - 1].value + resolvedXTicks[i].value) / 2);\r
    }\r
    return pts;\r
  }, [showMinorGrid, resolvedXTicks]);\r
\r
  const minorYPositions = useMemo(() => {\r
    if (!showMinorGrid || resolvedYTicks.length < 2) {\r
      return [];\r
    }\r
    const pts: number[] = [];\r
    for (let i = 1; i < resolvedYTicks.length; i++) {\r
      pts.push((resolvedYTicks[i - 1].value + resolvedYTicks[i].value) / 2);\r
    }\r
    return pts;\r
  }, [showMinorGrid, resolvedYTicks]);\r
\r
  // Clamp axis lines inside plot bounds if 0 is outside domain\r
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));\r
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));\r
  const hasOrigin =\r
    xDomain[0] <= 0 && xDomain[1] >= 0 && yDomain[0] <= 0 && yDomain[1] >= 0;\r
\r
  const plotW = Math.max(0, plotBounds.right - plotBounds.left);\r
  const plotH = Math.max(0, plotBounds.bottom - plotBounds.top);\r
  const arrowLen = 12;\r
  const arrowHalf = 5.5;\r
\r
  return (\r
    <CoordinateContext.Provider value={contextValue}>\r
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
        <defs>\r
          <clipPath id={plotClipId}>\r
            <rect x={plotBounds.left} y={plotBounds.top} width={plotW} height={plotH} />\r
          </clipPath>\r
        </defs>\r
\r
        {/* Minor Grid lines */}\r
        {showGrid &&\r
          showMinorGrid &&\r
          minorXPositions.map((mx) => (\r
            <line\r
              key={\`mgx-\${mx}\`}\r
              x1={toSvgX(mx)}\r
              y1={plotBounds.top}\r
              x2={toSvgX(mx)}\r
              y2={plotBounds.bottom}\r
              stroke={resolvedGridColor}\r
              strokeWidth={1}\r
              opacity={0.55}\r
            />\r
          ))}\r
        {showGrid &&\r
          showMinorGrid &&\r
          minorYPositions.map((my) => (\r
            <line\r
              key={\`mgy-\${my}\`}\r
              x1={plotBounds.left}\r
              y1={toSvgY(my)}\r
              x2={plotBounds.right}\r
              y2={toSvgY(my)}\r
              stroke={resolvedGridColor}\r
              strokeWidth={1}\r
              opacity={0.55}\r
            />\r
          ))}\r
\r
        {/* Major Grid lines */}\r
        {showGrid &&\r
          resolvedXTicks.map((tx) => (\r
            <line\r
              key={\`gx-\${tx.value}\`}\r
              x1={toSvgX(tx.value)}\r
              y1={plotBounds.top}\r
              x2={toSvgX(tx.value)}\r
              y2={plotBounds.bottom}\r
              stroke={resolvedGridColor}\r
              strokeWidth={1.75}\r
            />\r
          ))}\r
        {showGrid &&\r
          resolvedYTicks.map((ty) => (\r
            <line\r
              key={\`gy-\${ty.value}\`}\r
              x1={plotBounds.left}\r
              y1={toSvgY(ty.value)}\r
              x2={plotBounds.right}\r
              y2={toSvgY(ty.value)}\r
              stroke={resolvedGridColor}\r
              strokeWidth={1.75}\r
            />\r
          ))}\r
\r
        {/* Layers clipped to plotBounds when clipPlot=true */}\r
        {clipPlot ? <g clipPath={\`url(#\${plotClipId})\`}>{children}</g> : children}\r
\r
        {/* X and Y Axes */}\r
        <line\r
          x1={plotBounds.left}\r
          y1={originSvgY}\r
          x2={plotBounds.right}\r
          y2={originSvgY}\r
          stroke={resolvedAxisColor}\r
          strokeWidth={2.75}\r
        />\r
        <line\r
          x1={originSvgX}\r
          y1={plotBounds.bottom}\r
          x2={originSvgX}\r
          y2={plotBounds.top}\r
          stroke={resolvedAxisColor}\r
          strokeWidth={2.75}\r
        />\r
\r
        {/* Positive axis arrowheads */}\r
        {showArrows && (\r
          <>\r
            <polygon\r
              points={\`\${plotBounds.right + 4},\${originSvgY} \${plotBounds.right - arrowLen + 2},\${originSvgY - arrowHalf} \${plotBounds.right - arrowLen + 2},\${originSvgY + arrowHalf}\`}\r
              fill={resolvedAxisColor}\r
            />\r
            <polygon\r
              points={\`\${originSvgX},\${plotBounds.top - 4} \${originSvgX - arrowHalf},\${plotBounds.top + arrowLen - 2} \${originSvgX + arrowHalf},\${plotBounds.top + arrowLen - 2}\`}\r
              fill={resolvedAxisColor}\r
            />\r
          </>\r
        )}\r
\r
        {/* X ticks */}\r
        {resolvedXTicks.map((tx) => (\r
          <g key={\`tx-\${tx.value}\`}>\r
            <line\r
              x1={toSvgX(tx.value)}\r
              y1={originSvgY - 6}\r
              x2={toSvgX(tx.value)}\r
              y2={originSvgY + 6}\r
              stroke={resolvedAxisColor}\r
              strokeWidth={2}\r
            />\r
            <SvgLatex\r
              latex={tx.latex}\r
              x={toSvgX(tx.value)}\r
              y={originSvgY + 26}\r
              fontSize={21}\r
              color={resolvedAxisColor}\r
              anchor="center"\r
              boxWidth={72}\r
              boxHeight={36}\r
              halo={showGrid}\r
            />\r
          </g>\r
        ))}\r
\r
        {/* Y ticks */}\r
        {resolvedYTicks.map((ty) => (\r
          <g key={\`ty-\${ty.value}\`}>\r
            <line\r
              x1={originSvgX - 6}\r
              y1={toSvgY(ty.value)}\r
              x2={originSvgX + 6}\r
              y2={toSvgY(ty.value)}\r
              stroke={resolvedAxisColor}\r
              strokeWidth={2}\r
            />\r
            <SvgLatex\r
              latex={ty.latex}\r
              x={originSvgX - 16}\r
              y={toSvgY(ty.value)}\r
              fontSize={21}\r
              color={resolvedAxisColor}\r
              anchor="end"\r
              boxWidth={72}\r
              boxHeight={36}\r
              halo={showGrid}\r
            />\r
          </g>\r
        ))}\r
\r
        {hasOrigin && originLabel !== false && (\r
          <SvgLatex\r
            latex={originLabel}\r
            x={originSvgX - 14}\r
            y={originSvgY + 24}\r
            fontSize={22}\r
            color={resolvedAxisColor}\r
            anchor="end"\r
            boxWidth={48}\r
            boxHeight={36}\r
            halo={showGrid}\r
          />\r
        )}\r
\r
        <SvgLatex\r
          latex={xLabel}\r
          x={plotBounds.right + 16}\r
          y={originSvgY}\r
          fontSize={24}\r
          color={theme.colors.textMuted}\r
          anchor="start"\r
          boxWidth={80}\r
          boxHeight={40}\r
        />\r
        <SvgLatex\r
          latex={yLabel}\r
          x={originSvgX}\r
          y={plotBounds.top - 26}\r
          fontSize={24}\r
          color={theme.colors.textMuted}\r
          anchor="center"\r
          boxWidth={80}\r
          boxHeight={40}\r
        />\r
      </svg>\r
    </CoordinateContext.Provider>\r
  );\r
};\r
`;export{e as default};