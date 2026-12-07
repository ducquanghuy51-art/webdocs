var e=`import React, {useMemo} from 'react';\r
import {niceTickValues, SvgLatex, useSvgId, useVideoTheme} from '@lib/core';\r
import {PhysicsContext, PhysicsContextValue} from './PhysicsContext';\r
\r
export interface PhysicsStageProps {\r
  children?: React.ReactNode;\r
  width?: number;\r
  height?: number;\r
  pixelsPerMeter?: number;\r
  origin?: [number, number];\r
  showGrid?: boolean;\r
  showAxes?: boolean;\r
  showArrows?: boolean;\r
  showOriginLabel?: boolean;\r
  showTicks?: boolean;\r
  unitScale?: number;\r
  clipStage?: boolean;\r
  groundY?: number;\r
  wallX?: number;\r
  timeScale?: number;\r
  xLabel?: string;\r
  yLabel?: string;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const PhysicsStage: React.FC<PhysicsStageProps> = ({\r
  children,\r
  width = 1200,\r
  height = 720,\r
  pixelsPerMeter = 100,\r
  origin,\r
  showGrid = true,\r
  showAxes = true,\r
  showArrows = true,\r
  showOriginLabel = true,\r
  showTicks = false,\r
  unitScale,\r
  clipStage = true,\r
  groundY,\r
  wallX,\r
  timeScale = 1,\r
  xLabel = 'x\\\\ (\\\\text{m})',\r
  yLabel = 'y\\\\ (\\\\text{m})',\r
  ariaLabel = 'Physics simulation stage',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageClipId = useSvgId('physics-stage-clip');\r
  const hatchId = useSvgId('physics-ground-hatch');\r
\r
  const resolvedOrigin: [number, number] = useMemo(\r
    () => origin ?? [width * 0.2, height * 0.78],\r
    [origin, width, height]\r
  );\r
\r
  const contextValue = useMemo<PhysicsContextValue>(() => {\r
    const [ox, oy] = resolvedOrigin;\r
    return {\r
      width,\r
      height,\r
      pixelsPerMeter,\r
      origin: resolvedOrigin,\r
      timeScale,\r
      stageClipId: clipStage ? stageClipId : undefined,\r
      toSvgX: (mx: number) => ox + mx * pixelsPerMeter,\r
      toSvgY: (my: number) => oy - my * pixelsPerMeter,\r
    };\r
  }, [width, height, pixelsPerMeter, resolvedOrigin, timeScale, clipStage, stageClipId]);\r
\r
  const {toSvgX, toSvgY} = contextValue;\r
  const [ox, oy] = resolvedOrigin;\r
\r
  const minDomainX = -ox / pixelsPerMeter;\r
  const maxDomainX = (width - ox) / pixelsPerMeter;\r
  const minDomainY = -(height - oy) / pixelsPerMeter;\r
  const maxDomainY = oy / pixelsPerMeter;\r
\r
  const xGridLines = useMemo(() => {\r
    if (unitScale && unitScale > 0) {\r
      const start = Math.ceil(minDomainX / unitScale) * unitScale;\r
      const out: number[] = [];\r
      for (let v = start; v <= maxDomainX + 1e-9 && out.length < 120; v += unitScale) {\r
        out.push(Number(v.toFixed(6)));\r
      }\r
      return out;\r
    }\r
    return niceTickValues([minDomainX, maxDomainX], Math.max(4, Math.round(width / 120)));\r
  }, [unitScale, minDomainX, maxDomainX, width]);\r
\r
  const yGridLines = useMemo(() => {\r
    if (unitScale && unitScale > 0) {\r
      const start = Math.ceil(minDomainY / unitScale) * unitScale;\r
      const out: number[] = [];\r
      for (let v = start; v <= maxDomainY + 1e-9 && out.length < 120; v += unitScale) {\r
        out.push(Number(v.toFixed(6)));\r
      }\r
      return out;\r
    }\r
    return niceTickValues([minDomainY, maxDomainY], Math.max(4, Math.round(height / 120)));\r
  }, [unitScale, minDomainY, maxDomainY, height]);\r
\r
  const axisOriginVisible = ox >= 24 && ox <= width - 24 && oy >= 24 && oy <= height - 24;\r
\r
  return (\r
    <PhysicsContext.Provider value={contextValue}>\r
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
          {clipStage && (\r
            <clipPath id={stageClipId}>\r
              <rect x={0} y={0} width={width} height={height} />\r
            </clipPath>\r
          )}\r
          <pattern\r
            id={hatchId}\r
            width={12}\r
            height={12}\r
            patternUnits="userSpaceOnUse"\r
            patternTransform="rotate(45)"\r
          >\r
            <line x1={0} y1={0} x2={0} y2={12} stroke={theme.colors.textMuted} strokeWidth={1.6} strokeOpacity={0.45} />\r
          </pattern>\r
        </defs>\r
\r
        {showGrid &&\r
          xGridLines.map((gx) => (\r
            <line\r
              key={\`pgx-\${gx}\`}\r
              x1={toSvgX(gx)}\r
              y1={0}\r
              x2={toSvgX(gx)}\r
              y2={height}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
          ))}\r
        {showGrid &&\r
          yGridLines.map((gy) => (\r
            <line\r
              key={\`pgy-\${gy}\`}\r
              x1={0}\r
              y1={toSvgY(gy)}\r
              x2={width}\r
              y2={toSvgY(gy)}\r
              stroke={theme.colors.grid}\r
              strokeWidth={1.5}\r
            />\r
          ))}\r
\r
        {/* Optional Ground / Wall physical surfaces */}\r
        {groundY !== undefined && (\r
          <g>\r
            <rect\r
              x={0}\r
              y={toSvgY(groundY)}\r
              width={width}\r
              height={14}\r
              fill={\`url(#\${hatchId})\`}\r
            />\r
            <line\r
              x1={0}\r
              y1={toSvgY(groundY)}\r
              x2={width}\r
              y2={toSvgY(groundY)}\r
              stroke={theme.colors.textSecondary}\r
              strokeWidth={3}\r
            />\r
          </g>\r
        )}\r
\r
        {wallX !== undefined && (\r
          <g>\r
            <rect\r
              x={toSvgX(wallX) - 14}\r
              y={0}\r
              width={14}\r
              height={height}\r
              fill={\`url(#\${hatchId})\`}\r
            />\r
            <line\r
              x1={toSvgX(wallX)}\r
              y1={0}\r
              x2={toSvgX(wallX)}\r
              y2={height}\r
              stroke={theme.colors.textSecondary}\r
              strokeWidth={3}\r
            />\r
          </g>\r
        )}\r
\r
        {showAxes && (\r
          <g>\r
            <line\r
              x1={24}\r
              y1={oy}\r
              x2={width - 24}\r
              y2={oy}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2.5}\r
            />\r
            <line\r
              x1={ox}\r
              y1={height - 24}\r
              x2={ox}\r
              y2={24}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2.5}\r
            />\r
\r
            {showArrows && (\r
              <>\r
                <polygon\r
                  points={\`\${width - 14},\${oy} \${width - 28},\${oy - 7} \${width - 28},\${oy + 7}\`}\r
                  fill={theme.colors.axis}\r
                />\r
                <polygon\r
                  points={\`\${ox},14 \${ox - 7},28 \${ox + 7},28\`}\r
                  fill={theme.colors.axis}\r
                />\r
              </>\r
            )}\r
\r
            {showTicks &&\r
              xGridLines\r
                .filter((v) => Math.abs(v) > 1e-6)\r
                .map((gx) => {\r
                  const sx = toSvgX(gx);\r
                  if (sx < 40 || sx > width - 60) return null;\r
                  return (\r
                    <g key={\`ptx-\${gx}\`}>\r
                      <line x1={sx} y1={oy - 5} x2={sx} y2={oy + 5} stroke={theme.colors.axis} strokeWidth={2} />\r
                      <SvgLatex latex={String(gx)} x={sx} y={oy + 22} fontSize={18} color={theme.colors.textMuted} halo />\r
                    </g>\r
                  );\r
                })}\r
\r
            {showTicks &&\r
              yGridLines\r
                .filter((v) => Math.abs(v) > 1e-6)\r
                .map((gy) => {\r
                  const sy = toSvgY(gy);\r
                  if (sy < 45 || sy > height - 35) return null;\r
                  return (\r
                    <g key={\`pty-\${gy}\`}>\r
                      <line x1={ox - 5} y1={sy} x2={ox + 5} y2={sy} stroke={theme.colors.axis} strokeWidth={2} />\r
                      <SvgLatex latex={String(gy)} x={ox - 16} y={sy} fontSize={18} color={theme.colors.textMuted} anchor="end" halo />\r
                    </g>\r
                  );\r
                })}\r
\r
            {showOriginLabel && axisOriginVisible && (\r
              <SvgLatex\r
                latex="O"\r
                x={ox - 14}\r
                y={oy + 20}\r
                fontSize={20}\r
                color={theme.colors.textMuted}\r
                anchor="end"\r
                halo\r
              />\r
            )}\r
\r
            <SvgLatex\r
              latex={xLabel}\r
              x={width - 36}\r
              y={oy + 28}\r
              fontSize={22}\r
              color={theme.colors.textMuted}\r
              anchor="end"\r
              boxWidth={140}\r
              halo\r
            />\r
            <SvgLatex\r
              latex={yLabel}\r
              x={ox + 16}\r
              y={38}\r
              fontSize={22}\r
              color={theme.colors.textMuted}\r
              anchor="start"\r
              boxWidth={140}\r
              halo\r
            />\r
          </g>\r
        )}\r
\r
        <g clipPath={clipStage ? \`url(#\${stageClipId})\` : undefined}>{children}</g>\r
      </svg>\r
    </PhysicsContext.Provider>\r
  );\r
};\r
`;export{e as default};