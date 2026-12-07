var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, Point2D, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
import {useCoordinateSystem} from './CoordinateContext';\r
import {normalizeScalarFn, ScalarFnInput} from './fastcalcTypes';\r
\r
export interface SolidOfRevolutionProps extends MotionTimingProps {\r
  fn: ScalarFnInput;\r
  lowerFn?: ScalarFnInput;\r
  fromX: number;\r
  toX: number;\r
  samples?: number;\r
  ringCount?: number;\r
  ellipseAspect?: number;\r
  sliceAtX?: number | ((progress: number) => number);\r
  sliceThickness?: number;\r
  sliceLabel?: string;\r
  showMirrorCurve?: boolean;\r
  fill?: string;\r
  stroke?: string;\r
  sliceColor?: string;\r
}\r
\r
export const SolidOfRevolution: React.FC<SolidOfRevolutionProps> = ({\r
  fn,\r
  lowerFn,\r
  fromX,\r
  toX,\r
  samples = 64,\r
  ringCount = 5,\r
  ellipseAspect = 0.28,\r
  sliceAtX,\r
  sliceThickness,\r
  sliceLabel = 'R = f(x)',\r
  showMirrorCurve = true,\r
  fill,\r
  stroke,\r
  sliceColor,\r
  delayFrames = 0,\r
  durationFrames = 48,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedFill = fill ?? theme.colors.accentSoft;\r
  const resolvedStroke = stroke ?? theme.colors.accent;\r
  const resolvedSlice = sliceColor ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {viewBoxHeight, toSvgX, toSvgY} = useCoordinateSystem();\r
  const clipId = useSvgId('solid-rev-clip');\r
\r
  const localFrame = frame - delayFrames;\r
  const progress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const minX = Math.min(fromX, toX);\r
  const maxX = Math.max(fromX, toX);\r
  const spanX = Math.max(1e-6, maxX - minX);\r
  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);\r
  const resolvedLowerFn = useMemo(\r
    () => (lowerFn ? normalizeScalarFn(lowerFn) : undefined),\r
    [lowerFn]\r
  );\r
\r
  const {envelopePath, mirrorPath, upperPath, rings} = useMemo(() => {\r
    const count = Math.max(16, samples);\r
    const upperPts: Point2D[] = [];\r
    const lowerMirrorPts: Point2D[] = [];\r
    const innerTopPts: Point2D[] = [];\r
    const innerBotPts: Point2D[] = [];\r
\r
    for (let i = 0; i <= count; i++) {\r
      const x = minX + (spanX * i) / count;\r
      const y1 = Math.abs(resolvedFn(x));\r
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;\r
      const rOut = Math.max(y1, y2);\r
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;\r
      if (!Number.isFinite(rOut) || !Number.isFinite(rIn)) {\r
        continue;\r
      }\r
      const sx = toSvgX(x);\r
      upperPts.push({x: sx, y: toSvgY(rOut)});\r
      lowerMirrorPts.push({x: sx, y: toSvgY(-rOut)});\r
      if (resolvedLowerFn) {\r
        innerTopPts.push({x: sx, y: toSvgY(rIn)});\r
        innerBotPts.push({x: sx, y: toSvgY(-rIn)});\r
      }\r
    }\r
\r
    const toLine = (pts: Point2D[]) =>\r
      pts.map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`).join(' ');\r
\r
    let envPath = '';\r
    if (upperPts.length >= 2) {\r
      envPath = \`\${toLine(upperPts)} \${[...lowerMirrorPts]\r
        .reverse()\r
        .map((p) => \`L \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
        .join(' ')} Z\`;\r
    }\r
\r
    const rCount = Math.max(2, ringCount);\r
    const ringItems = Array.from({length: rCount}).map((_, idx) => {\r
      const t = rCount === 1 ? 0.5 : idx / (rCount - 1);\r
      const x = minX + spanX * t;\r
      const y1 = Math.abs(resolvedFn(x));\r
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;\r
      const rOut = Math.max(y1, y2);\r
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;\r
      const cx = toSvgX(x);\r
      const cy = toSvgY(0);\r
      const ryOut = Math.abs(toSvgY(rOut) - cy);\r
      const rxOut = ryOut * ellipseAspect;\r
      const ryIn = Math.abs(toSvgY(rIn) - cy);\r
      const rxIn = ryIn * ellipseAspect;\r
      return {\r
        x,\r
        cx,\r
        cy,\r
        rxOut,\r
        ryOut,\r
        rxIn,\r
        ryIn,\r
        isEndpoint: idx === 0 || idx === rCount - 1,\r
      };\r
    });\r
\r
    return {\r
      envelopePath: envPath,\r
      upperPath: toLine(upperPts),\r
      mirrorPath: toLine(lowerMirrorPts),\r
      rings: ringItems,\r
    };\r
  }, [resolvedFn, resolvedLowerFn, minX, spanX, samples, ringCount, ellipseAspect, toSvgX, toSvgY]);\r
\r
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  const svgFromX = toSvgX(minX);\r
  const svgToX = toSvgX(maxX);\r
  const clipLeft = Math.min(svgFromX, svgToX) - 60;\r
  const clipSpan = Math.abs(svgToX - svgFromX) + 120;\r
\r
  const renderEllipseHalves = (\r
    cx: number,\r
    cy: number,\r
    rx: number,\r
    ry: number,\r
    keyPrefix: string,\r
    strokeColor: string,\r
    width: number,\r
    solidBack = false\r
  ) => {\r
    if (ry < 1) {\r
      return null;\r
    }\r
    const safeRx = Math.max(1.5, rx);\r
    const backD = \`M \${cx.toFixed(2)} \${(cy - ry).toFixed(2)} A \${safeRx.toFixed(2)} \${ry.toFixed(2)} 0 0 0 \${cx.toFixed(2)} \${(cy + ry).toFixed(2)}\`;\r
    const frontD = \`M \${cx.toFixed(2)} \${(cy - ry).toFixed(2)} A \${safeRx.toFixed(2)} \${ry.toFixed(2)} 0 0 1 \${cx.toFixed(2)} \${(cy + ry).toFixed(2)}\`;\r
    return (\r
      <g key={keyPrefix}>\r
        <path\r
          d={backD}\r
          fill="none"\r
          stroke={strokeColor}\r
          strokeWidth={width}\r
          strokeDasharray={solidBack ? undefined : '6 5'}\r
          strokeOpacity={solidBack ? 0.85 : 0.6}\r
        />\r
        <path\r
          d={frontD}\r
          fill="none"\r
          stroke={strokeColor}\r
          strokeWidth={width}\r
          strokeOpacity={0.95}\r
        />\r
      </g>\r
    );\r
  };\r
\r
  // Optional active disk/washer slice\r
  const renderSlice = () => {\r
    if (sliceAtX === undefined) {\r
      return null;\r
    }\r
    const rawSx = typeof sliceAtX === 'function' ? sliceAtX(progress) : sliceAtX;\r
    const sx = Math.max(minX, Math.min(maxX, rawSx));\r
    const y1 = Math.abs(resolvedFn(sx));\r
    const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(sx)) : 0;\r
    const rOut = Math.max(y1, y2);\r
    const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;\r
    if (!Number.isFinite(rOut)) {\r
      return null;\r
    }\r
\r
    const cx = toSvgX(sx);\r
    const cy = toSvgY(0);\r
    const topY = toSvgY(rOut);\r
    const ryOut = Math.abs(topY - cy);\r
    const rxOut = Math.max(2, ryOut * ellipseAspect);\r
    const ryIn = Math.abs(toSvgY(rIn) - cy);\r
    const rxIn = Math.max(1, ryIn * ellipseAspect);\r
\r
    const dxWidth = Math.abs(toSvgX(sx + (sliceThickness ?? spanX * 0.03)) - cx);\r
    const bandW = Math.max(4, dxWidth);\r
\r
    const sliceReveal = interpolate(progress, [0.35, 0.85], [0, 1], {\r
      extrapolateLeft: 'clamp',\r
      extrapolateRight: 'clamp',\r
    });\r
\r
    if (sliceReveal <= 0.01) {\r
      return null;\r
    }\r
\r
    return (\r
      <g opacity={sliceReveal}>\r
        {/* Cylindrical thickness band */}\r
        <path\r
          d={\`M \${cx.toFixed(2)} \${(cy - ryOut).toFixed(2)} L \${(cx + bandW).toFixed(2)} \${(cy - ryOut).toFixed(2)} A \${rxOut.toFixed(2)} \${ryOut.toFixed(2)} 0 0 1 \${(cx + bandW).toFixed(2)} \${(cy + ryOut).toFixed(2)} L \${cx.toFixed(2)} \${(cy + ryOut).toFixed(2)} Z\`}\r
          fill={resolvedSlice}\r
          fillOpacity={0.28}\r
          stroke={resolvedSlice}\r
          strokeWidth={1.8}\r
        />\r
        <ellipse\r
          cx={cx}\r
          cy={cy}\r
          rx={rxOut}\r
          ry={ryOut}\r
          fill={resolvedSlice}\r
          fillOpacity={0.34}\r
          stroke={resolvedSlice}\r
          strokeWidth={2.6}\r
        />\r
        {lowerFn && ryIn > 2 && (\r
          <ellipse\r
            cx={cx}\r
            cy={cy}\r
            rx={rxIn}\r
            ry={ryIn}\r
            fill={theme.colors.background}\r
            fillOpacity={0.85}\r
            stroke={resolvedSlice}\r
            strokeWidth={2}\r
          />\r
        )}\r
        {/* Radius segment */}\r
        <line\r
          x1={cx}\r
          y1={cy}\r
          x2={cx}\r
          y2={topY}\r
          stroke={resolvedSlice}\r
          strokeWidth={3}\r
        />\r
        <circle cx={cx} cy={cy} r={4} fill={resolvedSlice} />\r
        <circle cx={cx} cy={topY} r={4.5} fill={resolvedSlice} />\r
        {sliceLabel && (\r
          <SvgLatex\r
            latex={sliceLabel}\r
            x={cx + Math.max(18, rxOut + 14)}\r
            y={(cy + topY) / 2}\r
            anchor="start"\r
            fontSize={22}\r
            color={resolvedSlice}\r
            halo\r
          />\r
        )}\r
      </g>\r
    );\r
  };\r
\r
  return (\r
    <g>\r
      <defs>\r
        <clipPath id={clipId}>\r
          <rect\r
            x={clipLeft}\r
            y={0}\r
            width={clipSpan * progress}\r
            height={viewBoxHeight}\r
          />\r
        </clipPath>\r
      </defs>\r
\r
      <g clipPath={\`url(#\${clipId})\`}>\r
        {envelopePath && (\r
          <path d={envelopePath} fill={resolvedFill} fillOpacity={0.36} stroke="none" />\r
        )}\r
\r
        {upperPath && (\r
          <path\r
            d={upperPath}\r
            fill="none"\r
            stroke={resolvedStroke}\r
            strokeWidth={3.2}\r
            strokeLinecap="round"\r
          />\r
        )}\r
\r
        {showMirrorCurve && mirrorPath && (\r
          <path\r
            d={mirrorPath}\r
            fill="none"\r
            stroke={resolvedStroke}\r
            strokeWidth={2.4}\r
            strokeDasharray="7 5"\r
            strokeOpacity={0.8}\r
          />\r
        )}\r
\r
        {rings.map((ring, idx) => (\r
          <g key={\`ring-\${idx}\`}>\r
            {renderEllipseHalves(\r
              ring.cx,\r
              ring.cy,\r
              ring.rxOut,\r
              ring.ryOut,\r
              \`out-\${idx}\`,\r
              resolvedStroke,\r
              ring.isEndpoint ? 2.6 : 1.8,\r
              idx === 0\r
            )}\r
            {lowerFn &&\r
              renderEllipseHalves(\r
                ring.cx,\r
                ring.cy,\r
                ring.rxIn,\r
                ring.ryIn,\r
                \`in-\${idx}\`,\r
                theme.colors.textMuted,\r
                1.6\r
              )}\r
          </g>\r
        ))}\r
      </g>\r
\r
      {renderSlice()}\r
    </g>\r
  );\r
};\r
`;export{e as default};