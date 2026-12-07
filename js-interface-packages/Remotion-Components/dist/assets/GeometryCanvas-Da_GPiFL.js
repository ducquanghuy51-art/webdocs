var e=`import React, {useMemo} from 'react';\r
import {mapDomainToSvg, niceTickValues, SvgLatex, useSvgId, useVideoTheme} from '@lib/core';\r
import {\r
  computeGeoDomains,\r
  GeoBoundableInput,\r
  GeometryContext,\r
  GeometryContextValue,\r
} from './GeometryContext';\r
\r
export interface GeometryCanvasProps {\r
  children?: React.ReactNode;\r
  xDomain?: [number, number];\r
  yDomain?: [number, number];\r
  /** Optional list of entities/points (supports fastgeo entities & nested frame arrays for union bounds) used to auto-compute \`xDomain\`/\`yDomain\` when omitted. */\r
  entities?: ReadonlyArray<GeoBoundableInput>;\r
  /** Extra margin ratio when auto-computing bounds from \`entities\` (default: 0.15). */\r
  paddingRatio?: number;\r
  width?: number;\r
  height?: number;\r
  padding?: {\r
    top?: number;\r
    right?: number;\r
    bottom?: number;\r
    left?: number;\r
  };\r
  showGrid?: boolean;\r
  showAxes?: boolean;\r
  clipPlot?: boolean;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const GeometryCanvas: React.FC<GeometryCanvasProps> = ({\r
  children,\r
  xDomain,\r
  yDomain,\r
  entities,\r
  paddingRatio = 0.15,\r
  width = 860,\r
  height = 700,\r
  padding,\r
  showGrid = false,\r
  showAxes = false,\r
  clipPlot = false,\r
  ariaLabel = 'Euclidean geometry canvas',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const clipId = useSvgId('geo-clip');\r
\r
  const padLeft = padding?.left ?? 48;\r
  const padRight = padding?.right ?? 48;\r
  const padTop = padding?.top ?? 48;\r
  const padBottom = padding?.bottom ?? 48;\r
\r
  const {resolvedXDomain, resolvedYDomain} = useMemo(() => {\r
    if (xDomain && yDomain) {\r
      return {resolvedXDomain: xDomain, resolvedYDomain: yDomain};\r
    }\r
    const auto = computeGeoDomains(entities ?? [], {paddingRatio});\r
    return {\r
      resolvedXDomain: xDomain ?? auto.xDomain,\r
      resolvedYDomain: yDomain ?? auto.yDomain,\r
    };\r
  }, [xDomain, yDomain, entities, paddingRatio]);\r
\r
  const {plotBounds, pxPerUnit} = useMemo(() => {\r
    const availW = Math.max(40, width - padLeft - padRight);\r
    const availH = Math.max(40, height - padTop - padBottom);\r
    const xSpan = Math.max(1e-6, Math.abs(resolvedXDomain[1] - resolvedXDomain[0]));\r
    const ySpan = Math.max(1e-6, Math.abs(resolvedYDomain[1] - resolvedYDomain[0]));\r
    const unitScale = Math.min(availW / xSpan, availH / ySpan);\r
    const usedW = xSpan * unitScale;\r
    const usedH = ySpan * unitScale;\r
    const ox = padLeft + (availW - usedW) / 2;\r
    const oy = padTop + (availH - usedH) / 2;\r
\r
    return {\r
      pxPerUnit: unitScale,\r
      plotBounds: {\r
        left: ox,\r
        right: ox + usedW,\r
        top: oy,\r
        bottom: oy + usedH,\r
      },\r
    };\r
  }, [width, height, padLeft, padRight, padTop, padBottom, resolvedXDomain, resolvedYDomain]);\r
\r
  const contextValue = useMemo<GeometryContextValue>(() => {\r
    const toSvgX = (x: number) => mapDomainToSvg(x, resolvedXDomain, [plotBounds.left, plotBounds.right]);\r
    const toSvgY = (y: number) => mapDomainToSvg(y, resolvedYDomain, [plotBounds.bottom, plotBounds.top]);\r
    return {\r
      xDomain: resolvedXDomain,\r
      yDomain: resolvedYDomain,\r
      viewBoxWidth: width,\r
      viewBoxHeight: height,\r
      pxPerUnit,\r
      plotBounds,\r
      toSvgX,\r
      toSvgY,\r
    };\r
  }, [resolvedXDomain, resolvedYDomain, width, height, pxPerUnit, plotBounds]);\r
\r
  const {toSvgX, toSvgY} = contextValue;\r
  const xTicks = useMemo(() => (showGrid ? niceTickValues(resolvedXDomain, 7) : []), [showGrid, resolvedXDomain]);\r
  const yTicks = useMemo(() => (showGrid ? niceTickValues(resolvedYDomain, 7) : []), [showGrid, resolvedYDomain]);\r
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));\r
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));\r
\r
  return (\r
    <GeometryContext.Provider value={contextValue}>\r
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
          <clipPath id={clipId}>\r
            <rect\r
              x={plotBounds.left}\r
              y={plotBounds.top}\r
              width={Math.max(0, plotBounds.right - plotBounds.left)}\r
              height={Math.max(0, plotBounds.bottom - plotBounds.top)}\r
            />\r
          </clipPath>\r
        </defs>\r
\r
        {showGrid &&\r
          xTicks.map((tx) => (\r
            <line\r
              key={\`ggx-\${tx}\`}\r
              x1={toSvgX(tx)}\r
              y1={plotBounds.top}\r
              x2={toSvgX(tx)}\r
              y2={plotBounds.bottom}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
          ))}\r
        {showGrid &&\r
          yTicks.map((ty) => (\r
            <line\r
              key={\`ggy-\${ty}\`}\r
              x1={plotBounds.left}\r
              y1={toSvgY(ty)}\r
              x2={plotBounds.right}\r
              y2={toSvgY(ty)}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
          ))}\r
\r
        {showAxes && (\r
          <g opacity={0.65}>\r
            <line\r
              x1={plotBounds.left}\r
              y1={originSvgY}\r
              x2={plotBounds.right}\r
              y2={originSvgY}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2}\r
            />\r
            <line\r
              x1={originSvgX}\r
              y1={plotBounds.bottom}\r
              x2={originSvgX}\r
              y2={plotBounds.top}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2}\r
            />\r
            <SvgLatex latex="x" x={plotBounds.right + 12} y={originSvgY} fontSize={20} color={theme.colors.textMuted} anchor="start" />\r
            <SvgLatex latex="y" x={originSvgX} y={plotBounds.top - 18} fontSize={20} color={theme.colors.textMuted} anchor="center" />\r
          </g>\r
        )}\r
\r
        {clipPlot ? <g clipPath={\`url(#\${clipId})\`}>{children}</g> : children}\r
      </svg>\r
    </GeometryContext.Provider>\r
  );\r
};\r
`;export{e as default};