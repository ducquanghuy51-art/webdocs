var e=`import React, {useContext} from 'react';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface RayOpticsBenchProps {\r
  lensType?: 'converging' | 'diverging';\r
  /** Magnitude of focal length f in arbitrary optical units (default 2.0) */\r
  focalLength?: number;\r
  /** Object distance d > 0 from lens on left side; static or function of time t */\r
  objectDistance?: number | ((t: number) => number);\r
  /** Object height AB (default 1.3) */\r
  objectHeight?: number;\r
  objectLabels?: [string, string];\r
  imageLabels?: [string, string];\r
  showRays?: boolean;\r
  showFocalLabels?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  pixelsPerUnit?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const RayOpticsBench: React.FC<RayOpticsBenchProps> = ({\r
  lensType = 'converging',\r
  focalLength = 2.0,\r
  objectDistance = 3.2,\r
  objectHeight = 1.35,\r
  objectLabels = ['A', 'B'],\r
  imageLabels = ["A'", "B'"],\r
  showRays = true,\r
  showFocalLabels = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 600,\r
  pixelsPerUnit = 92,\r
  ariaLabel = 'Thin lens geometric ray optics bench',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;\r
\r
  const fMag = Math.max(0.4, Math.abs(focalLength));\r
  const fSigned = lensType === 'converging' ? fMag : -fMag;\r
  const dRaw = typeof objectDistance === 'function' ? objectDistance(t) : objectDistance;\r
  const d = Math.max(0.35, dRaw);\r
  const h = objectHeight;\r
\r
  const ox = width * 0.5;\r
  const oy = height * 0.54;\r
  const toX = (ux: number) => ox + ux * pixelsPerUnit;\r
  const toY = (uy: number) => oy - uy * pixelsPerUnit;\r
\r
  // Object at (-d, h)\r
  const objA = {x: -d, y: 0};\r
  const objB = {x: -d, y: h};\r
\r
  // Thin lens equation 1/d + 1/d' = 1/f\r
  const denom = d - fSigned;\r
  const isAtFocus = Math.abs(denom) < 0.06;\r
  const dPrime = isAtFocus ? (denom >= 0 ? 40 : -40) : (d * fSigned) / denom;\r
  const hPrime = (-dPrime / d) * h;\r
  const isVirtualImage = dPrime < 0;\r
\r
  // Focal coordinates along axis: for converging F on left (-f), F' on right (+f); for diverging reversed\r
  const fLeftX = -fMag;\r
  const fRightX = fMag;\r
\r
  const lensHalfH = height * 0.36;\r
  const minDomainX = -(ox - 30) / pixelsPerUnit;\r
  const maxDomainX = (width - ox - 30) / pixelsPerUnit;\r
\r
  // Compute exit lines on right of lens for rays exiting (0, yHit) with direction towards/away from image B'\r
  const ray1Exit = {\r
    x1: 0,\r
    y1: h,\r
    x2: maxDomainX,\r
    y2:\r
      lensType === 'converging'\r
        ? h + ((-h) / fMag) * maxDomainX\r
        : h + (h / fMag) * maxDomainX,\r
  };\r
  const ray2Slope = -h / d;\r
  const ray2Exit = {\r
    x1: 0,\r
    y1: 0,\r
    x2: maxDomainX,\r
    y2: ray2Slope * maxDomainX,\r
  };\r
\r
  // Ray 3: passes through focal point F (at -f for converging, aimed at +f for diverging) -> exits parallel at y = hPrime!\r
  const ray3HitY = !isAtFocus ? hPrime : lensType === 'converging' ? -h : h * (fMag / (d + fMag));\r
  const clampedRay3HitY = Math.max(-lensHalfH / pixelsPerUnit, Math.min(lensHalfH / pixelsPerUnit, ray3HitY));\r
\r
  const renderMidArrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {\r
    const mx = (x1 + x2) / 2;\r
    const my = (y1 + y2) / 2;\r
    const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;\r
    return (\r
      <polygon\r
        points="8,0 -6,-4.5 -6,4.5"\r
        fill={color}\r
        transform={\`translate(\${mx.toFixed(1)}, \${my.toFixed(1)}) rotate(\${ang.toFixed(1)})\`}\r
      />\r
    );\r
  };\r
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
      {/* Principal optical axis Delta */}\r
      <line\r
        x1={28}\r
        y1={oy}\r
        x2={width - 28}\r
        y2={oy}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.2}\r
      />\r
      <polygon\r
        points={\`\${width - 18},\${oy} \${width - 30},\${oy - 6} \${width - 30},\${oy + 6}\`}\r
        fill={theme.colors.axis}\r
      />\r
      <SvgLatex\r
        latex="\\Delta"\r
        x={width - 34}\r
        y={oy + 24}\r
        fontSize={21}\r
        color={theme.colors.textMuted}\r
      />\r
\r
      {/* Thin lens schematic line with outward (converging) or inward (diverging) arrowheads */}\r
      <line\r
        x1={ox}\r
        y1={oy - lensHalfH}\r
        x2={ox}\r
        y2={oy + lensHalfH}\r
        stroke={theme.colors.accent}\r
        strokeWidth={4}\r
      />\r
      {lensType === 'converging' ? (\r
        <>\r
          <polyline\r
            points={\`\${ox - 11},\${oy - lensHalfH + 16} \${ox},\${oy - lensHalfH} \${ox + 11},\${oy - lensHalfH + 16}\`}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.5}\r
            strokeLinejoin="round"\r
          />\r
          <polyline\r
            points={\`\${ox - 11},\${oy + lensHalfH - 16} \${ox},\${oy + lensHalfH} \${ox + 11},\${oy + lensHalfH - 16}\`}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.5}\r
            strokeLinejoin="round"\r
          />\r
        </>\r
      ) : (\r
        <>\r
          <polyline\r
            points={\`\${ox - 12},\${oy - lensHalfH - 10} \${ox},\${oy - lensHalfH + 6} \${ox + 12},\${oy - lensHalfH - 10}\`}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.5}\r
            strokeLinejoin="round"\r
          />\r
          <polyline\r
            points={\`\${ox - 12},\${oy + lensHalfH + 10} \${ox},\${oy + lensHalfH - 6} \${ox + 12},\${oy + lensHalfH + 10}\`}\r
            fill="none"\r
            stroke={theme.colors.accent}\r
            strokeWidth={3.5}\r
            strokeLinejoin="round"\r
          />\r
        </>\r
      )}\r
\r
      {/* Optical center O and Focal points F, F' */}\r
      <circle cx={ox} cy={oy} r={4.5} fill={theme.colors.textPrimary} />\r
      <SvgLatex latex="O" x={ox + 14} y={oy + 22} fontSize={20} color={theme.colors.textMuted} halo={halo} />\r
\r
      <circle cx={toX(fLeftX)} cy={oy} r={4.5} fill={theme.colors.accent} />\r
      <circle cx={toX(fRightX)} cy={oy} r={4.5} fill={theme.colors.accent} />\r
      {showFocalLabels && (\r
        <>\r
          <SvgLatex\r
            latex={lensType === 'converging' ? 'F' : "F'"}\r
            x={toX(fLeftX)}\r
            y={oy + 24}\r
            fontSize={20}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex={lensType === 'converging' ? "F'" : 'F'}\r
            x={toX(fRightX)}\r
            y={oy + 24}\r
            fontSize={20}\r
            color={theme.colors.accent}\r
            halo={halo}\r
          />\r
        </>\r
      )}\r
\r
      {/* Three principal light rays */}\r
      {showRays && (\r
        <g>\r
          {/* Ray 1: Parallel to axis -> through F' (converging) or diverging from F' (diverging) */}\r
          <line\r
            x1={toX(objB.x)}\r
            y1={toY(objB.y)}\r
            x2={ox}\r
            y2={toY(h)}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.5}\r
          />\r
          {renderMidArrow(toX(objB.x), toY(objB.y), ox, toY(h), theme.colors.warning)}\r
          <line\r
            x1={ox}\r
            y1={toY(ray1Exit.y1)}\r
            x2={toX(ray1Exit.x2)}\r
            y2={toY(ray1Exit.y2)}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.5}\r
          />\r
          {renderMidArrow(ox, toY(ray1Exit.y1), toX(maxDomainX * 0.6), toY(h + (lensType === 'converging' ? (-h / fMag) * maxDomainX * 0.6 : (h / fMag) * maxDomainX * 0.6)), theme.colors.warning)}\r
\r
          {/* Ray 2: Through optical center O undeviated */}\r
          <line\r
            x1={toX(objB.x)}\r
            y1={toY(objB.y)}\r
            x2={toX(ray2Exit.x2)}\r
            y2={toY(ray2Exit.y2)}\r
            stroke={theme.colors.success}\r
            strokeWidth={2.5}\r
          />\r
          {renderMidArrow(toX(objB.x), toY(objB.y), ox, oy, theme.colors.success)}\r
\r
          {/* Ray 3: Through F (converging) or aimed at F (diverging) -> exits parallel */}\r
          {Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && !isAtFocus && (\r
            <>\r
              <line\r
                x1={toX(objB.x)}\r
                y1={toY(objB.y)}\r
                x2={ox}\r
                y2={toY(clampedRay3HitY)}\r
                stroke={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                strokeWidth={2.3}\r
              />\r
              <line\r
                x1={ox}\r
                y1={toY(clampedRay3HitY)}\r
                x2={toX(maxDomainX)}\r
                y2={toY(clampedRay3HitY)}\r
                stroke={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                strokeWidth={2.3}\r
              />\r
            </>\r
          )}\r
\r
          {/* Virtual backward dashed extensions when virtual image forms (d' < 0) */}\r
          {!isAtFocus && isVirtualImage && dPrime > minDomainX * 1.4 && (\r
            <g opacity={0.78}>\r
              <line\r
                x1={ox}\r
                y1={toY(h)}\r
                x2={toX(dPrime)}\r
                y2={toY(hPrime)}\r
                stroke={theme.colors.warning}\r
                strokeWidth={2}\r
                strokeDasharray="6 5"\r
              />\r
              <line\r
                x1={ox}\r
                y1={oy}\r
                x2={toX(dPrime)}\r
                y2={toY(hPrime)}\r
                stroke={theme.colors.success}\r
                strokeWidth={2}\r
                strokeDasharray="6 5"\r
              />\r
              {Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && (\r
                <line\r
                  x1={ox}\r
                  y1={toY(clampedRay3HitY)}\r
                  x2={toX(dPrime)}\r
                  y2={toY(hPrime)}\r
                  stroke={theme.colors.seriesPalette[1] ?? theme.colors.accent}\r
                  strokeWidth={2}\r
                  strokeDasharray="6 5"\r
                />\r
              )}\r
            </g>\r
          )}\r
        </g>\r
      )}\r
\r
      {/* Object AB */}\r
      <g>\r
        <line\r
          x1={toX(objA.x)}\r
          y1={oy}\r
          x2={toX(objB.x)}\r
          y2={toY(objB.y)}\r
          stroke={theme.colors.textPrimary}\r
          strokeWidth={4.5}\r
          strokeLinecap="round"\r
        />\r
        <polygon\r
          points={\`\${toX(objB.x)},\${toY(objB.y) - 6} \${toX(objB.x) - 7},\${toY(objB.y) + 9} \${toX(objB.x) + 7},\${toY(objB.y) + 9}\`}\r
          fill={theme.colors.textPrimary}\r
        />\r
        <SvgLatex\r
          latex={objectLabels[0]}\r
          x={toX(objA.x)}\r
          y={oy + 24}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
          halo={halo}\r
        />\r
        <SvgLatex\r
          latex={objectLabels[1]}\r
          x={toX(objB.x)}\r
          y={toY(objB.y) - 24}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
          halo={halo}\r
        />\r
      </g>\r
\r
      {/* Formed image A'B' (solid if real, dashed if virtual) */}\r
      {!isAtFocus && dPrime >= minDomainX * 1.1 && dPrime <= maxDomainX * 1.1 && (\r
        <g>\r
          <line\r
            x1={toX(dPrime)}\r
            y1={oy}\r
            x2={toX(dPrime)}\r
            y2={toY(hPrime)}\r
            stroke={theme.colors.danger}\r
            strokeWidth={4.5}\r
            strokeDasharray={isVirtualImage ? '7 5' : undefined}\r
            strokeLinecap="round"\r
          />\r
          {hPrime >= 0 ? (\r
            <polygon\r
              points={\`\${toX(dPrime)},\${toY(hPrime) - 6} \${toX(dPrime) - 7},\${toY(hPrime) + 9} \${toX(dPrime) + 7},\${toY(hPrime) + 9}\`}\r
              fill={theme.colors.danger}\r
            />\r
          ) : (\r
            <polygon\r
              points={\`\${toX(dPrime)},\${toY(hPrime) + 6} \${toX(dPrime) - 7},\${toY(hPrime) - 9} \${toX(dPrime) + 7},\${toY(hPrime) - 9}\`}\r
              fill={theme.colors.danger}\r
            />\r
          )}\r
          <SvgLatex\r
            latex={imageLabels[0]}\r
            x={toX(dPrime)}\r
            y={oy + (hPrime >= 0 ? 24 : -22)}\r
            fontSize={21}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
          <SvgLatex\r
            latex={imageLabels[1]}\r
            x={toX(dPrime)}\r
            y={toY(hPrime) + (hPrime >= 0 ? -24 : 26)}\r
            fontSize={21}\r
            color={theme.colors.danger}\r
            halo={halo}\r
          />\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};