var e=`import React, {useMemo} from 'react';\r
import {Point2D, SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {usePhysicsStage} from './PhysicsContext';\r
\r
export interface TrajectoryMotionProps {\r
  positionAt: (t: number) => [number, number];\r
  velocityAt?: (t: number) => [number, number];\r
  accelerationAt?: (t: number) => [number, number];\r
  maxTimeSec?: number;\r
  /** @deprecated Use maxTimeSec instead. */\r
  maxTime?: number;\r
  samples?: number;\r
  showTrail?: boolean;\r
  showGuidePath?: boolean;\r
  showVelocity?: boolean;\r
  showAcceleration?: boolean;\r
  vectorScale?: number;\r
  strobeInterval?: number;\r
  showProjections?: boolean;\r
  objectRadius?: number;\r
  color?: string;\r
  label?: string;\r
  delayFrames?: number;\r
}\r
\r
const renderSmallArrow = (\r
  x1: number,\r
  y1: number,\r
  x2: number,\r
  y2: number,\r
  color: string,\r
  latex: string\r
) => {\r
  const len = Math.hypot(x2 - x1, y2 - y1);\r
  if (len < 6) {\r
    return null;\r
  }\r
  const angle = Math.atan2(y2 - y1, x2 - x1);\r
  const head = 11;\r
  const lx = x2 - head * Math.cos(angle - Math.PI / 6);\r
  const ly = y2 - head * Math.sin(angle - Math.PI / 6);\r
  const rx = x2 - head * Math.cos(angle + Math.PI / 6);\r
  const ry = y2 - head * Math.sin(angle + Math.PI / 6);\r
  return (\r
    <g>\r
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />\r
      <polygon points={\`\${x2},\${y2} \${lx},\${ly} \${rx},\${ry}\`} fill={color} />\r
      <SvgLatex\r
        latex={latex}\r
        x={x2 + Math.cos(angle) * 18}\r
        y={y2 + Math.sin(angle) * 18}\r
        fontSize={21}\r
        color={color}\r
        halo\r
      />\r
    </g>\r
  );\r
};\r
\r
export const TrajectoryMotion: React.FC<TrajectoryMotionProps> = ({\r
  positionAt,\r
  velocityAt,\r
  accelerationAt,\r
  maxTimeSec,\r
  maxTime,\r
  samples = 80,\r
  showTrail = true,\r
  showGuidePath = true,\r
  showVelocity = false,\r
  showAcceleration = false,\r
  vectorScale = 0.22,\r
  strobeInterval,\r
  showProjections = false,\r
  objectRadius = 14,\r
  color,\r
  label,\r
  delayFrames = 0,\r
}) => {\r
  const effMaxTime = maxTimeSec ?? maxTime ?? 3;\r
  const theme = useVideoTheme();\r
  const resolvedColor = color ?? theme.colors.warning;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();\r
\r
  const t = Math.min(effMaxTime, (Math.max(0, frame - delayFrames) / fps) * timeScale);\r
\r
  const guidePath = useMemo(() => {\r
    const pts: Point2D[] = [];\r
    const safeSamples = Math.max(2, samples);\r
    for (let i = 0; i <= safeSamples; i++) {\r
      const sampleT = (effMaxTime * i) / safeSamples;\r
      const [px, py] = positionAt(sampleT);\r
      pts.push({x: toSvgX(px), y: toSvgY(py)});\r
    }\r
    return pts\r
      .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
      .join(' ');\r
  }, [positionAt, effMaxTime, samples, toSvgX, toSvgY]);\r
\r
  const trailPath = useMemo(() => {\r
    if (t <= 0) {\r
      return '';\r
    }\r
    const pts: Point2D[] = [];\r
    const trailSteps = Math.max(2, Math.round((t / Math.max(0.01, effMaxTime)) * samples));\r
    for (let i = 0; i <= trailSteps; i++) {\r
      const sampleT = (t * i) / trailSteps;\r
      const [px, py] = positionAt(sampleT);\r
      pts.push({x: toSvgX(px), y: toSvgY(py)});\r
    }\r
    return pts\r
      .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
      .join(' ');\r
  }, [positionAt, t, effMaxTime, samples, toSvgX, toSvgY]);\r
\r
  const strobeDots = useMemo(() => {\r
    if (!strobeInterval || strobeInterval <= 0) {\r
      return [];\r
    }\r
    const dots: Array<{x: number; y: number; opacity: number}> = [];\r
    for (let st = 0; st < t - 1e-4 && dots.length < 80; st += strobeInterval) {\r
      const [px, py] = positionAt(st);\r
      dots.push({\r
        x: toSvgX(px),\r
        y: toSvgY(py),\r
        opacity: 0.25 + 0.45 * (st / Math.max(0.01, t)),\r
      });\r
    }\r
    return dots;\r
  }, [strobeInterval, t, positionAt, toSvgX, toSvgY]);\r
\r
  const [currX, currY] = positionAt(t);\r
  const svgX = toSvgX(currX);\r
  const svgY = toSvgY(currY);\r
\r
  // Instantaneous velocity & acceleration\r
  const dt = 0.01;\r
  const [vx, vy] = useMemo(() => {\r
    if (!showVelocity) return [0, 0];\r
    if (velocityAt) return velocityAt(t);\r
    const t0 = Math.max(0, t - dt);\r
    const t1 = Math.min(effMaxTime, t + dt);\r
    const span = Math.max(1e-5, t1 - t0);\r
    const [x0, y0] = positionAt(t0);\r
    const [x1, y1] = positionAt(t1);\r
    return [(x1 - x0) / span, (y1 - y0) / span];\r
  }, [showVelocity, velocityAt, positionAt, t, effMaxTime]);\r
\r
  const [ax, ay] = useMemo(() => {\r
    if (!showAcceleration) return [0, 0];\r
    if (accelerationAt) return accelerationAt(t);\r
    const t0 = Math.max(0, t - dt);\r
    const t1 = Math.min(effMaxTime, t + dt);\r
    const span = Math.max(1e-5, t1 - t0);\r
    const [x0, y0] = positionAt(t0);\r
    const [xm, ym] = positionAt(t);\r
    const [x1, y1] = positionAt(t1);\r
    return [\r
      (x1 - 2 * xm + x0) / (0.25 * span * span),\r
      (y1 - 2 * ym + y0) / (0.25 * span * span),\r
    ];\r
  }, [showAcceleration, accelerationAt, positionAt, t, effMaxTime]);\r
\r
  const zeroX = toSvgX(0);\r
  const zeroY = toSvgY(0);\r
\r
  return (\r
    <g>\r
      {showGuidePath && (\r
        <path\r
          d={guidePath}\r
          fill="none"\r
          stroke={theme.colors.border}\r
          strokeWidth={2}\r
          strokeDasharray="6 6"\r
        />\r
      )}\r
      {showTrail && trailPath && (\r
        <path\r
          d={trailPath}\r
          fill="none"\r
          stroke={resolvedColor}\r
          strokeWidth={4}\r
          strokeLinecap="round"\r
        />\r
      )}\r
\r
      {showProjections && (\r
        <g opacity={0.65}>\r
          <line x1={svgX} y1={svgY} x2={svgX} y2={zeroY} stroke={theme.colors.textMuted} strokeWidth={1.8} strokeDasharray="5 5" />\r
          <line x1={svgX} y1={svgY} x2={zeroX} y2={svgY} stroke={theme.colors.textMuted} strokeWidth={1.8} strokeDasharray="5 5" />\r
        </g>\r
      )}\r
\r
      {strobeDots.map((d, idx) => (\r
        <circle\r
          key={\`st-\${idx}\`}\r
          cx={d.x}\r
          cy={d.y}\r
          r={Math.max(5, objectRadius * 0.6)}\r
          fill={resolvedColor}\r
          opacity={d.opacity}\r
        />\r
      ))}\r
\r
      <circle cx={svgX} cy={svgY} r={objectRadius} fill={resolvedColor} />\r
      <circle cx={svgX} cy={svgY} r={objectRadius + 6} fill="none" stroke={resolvedColor} opacity={0.35} strokeWidth={2} />\r
\r
      {showVelocity &&\r
        renderSmallArrow(\r
          svgX,\r
          svgY,\r
          toSvgX(currX + vx * vectorScale),\r
          toSvgY(currY + vy * vectorScale),\r
          theme.colors.success,\r
          '\\\\vec{v}'\r
        )}\r
\r
      {showAcceleration &&\r
        renderSmallArrow(\r
          svgX,\r
          svgY,\r
          toSvgX(currX + ax * vectorScale),\r
          toSvgY(currY + ay * vectorScale),\r
          theme.colors.danger,\r
          '\\\\vec{a}'\r
        )}\r
\r
      {label && (\r
        <SvgLatex\r
          latex={label}\r
          x={svgX}\r
          y={svgY - objectRadius - 24}\r
          fontSize={24}\r
          color={resolvedColor}\r
          anchor="center"\r
          halo\r
        />\r
      )}\r
    </g>\r
  );\r
};\r
`;export{e as default};