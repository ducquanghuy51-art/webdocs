var e=`import React from 'react';\r
import {random} from 'remotion';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {useDeterministicSeed} from '../../runtime/SeedContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../../timeline/TimelineContext';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {\r
  computeEdgeFadeOpacity,\r
  computeQuietZoneAttenuation,\r
} from './backdropMath';\r
\r
export type ParticlePreset = 'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow';\r
export type ParticleShape = 'circle' | 'rect' | 'streak' | 'star' | 'hexagon';\r
\r
export interface ParticleFieldProps extends BaseEffectProps {\r
  preset?: ParticlePreset;\r
  shape?: ParticleShape;\r
  count?: number;\r
  colors?: string[];\r
  minSize?: number;\r
  maxSize?: number;\r
  speed?: number;\r
  origin?: {x: number; y: number};\r
  /** Depth strata layers (1..3): smaller background particles drift slower and fainter. */\r
  depthStrata?: 1 | 2 | 3;\r
  /** Soft fade padding (px) around stage borders to eliminate wrap-around pop-in seams. */\r
  edgeFadePx?: number;\r
  /** Attenuates particle opacity inside central focal zone (0..0.9). */\r
  avoidCenterPct?: number;\r
  /** Enforces exact phase wrapping across durationInFrames for seamless loops. */\r
  seamlessLoop?: boolean;\r
  zIndex?: number;\r
}\r
\r
const wrapModulo = (v: number, max: number): number => {\r
  if (max <= 0) {\r
    return 0;\r
  }\r
  return ((v % max) + max) % max;\r
};\r
\r
export const ParticleField: React.FC<ParticleFieldProps> = ({\r
  preset = 'dust',\r
  shape,\r
  count = 36,\r
  colors,\r
  minSize = 3,\r
  maxSize = 9,\r
  speed = 1,\r
  origin = {x: 50, y: 50},\r
  depthStrata = 1,\r
  edgeFadePx = 64,\r
  avoidCenterPct = 0,\r
  seamlessLoop = false,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedSeed = useDeterministicSeed(seed, 'particle-field');\r
  const frame = useSafeFrame();\r
  const {\r
    width: canvasWidth,\r
    height: canvasHeight,\r
    fps,\r
    durationInFrames,\r
    isStatic,\r
    hasExplicitFrame,\r
  } = useSafeVideoConfig();\r
\r
  const resolvedQuality = quality ?? capabilities.quality;\r
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {\r
    return null;\r
  }\r
\r
  const resolvedShape: ParticleShape =\r
    shape ?? (preset === 'confetti' ? 'rect' : 'circle');\r
\r
  const palette =\r
    colors && colors.length > 0\r
      ? colors\r
      : [\r
          ...(theme.effects?.auroraPalette ??\r
            theme.colors.seriesPalette.slice(0, 3)),\r
          theme.colors.warning,\r
        ];\r
\r
  const maxCap =\r
    resolvedQuality === 'fast' ? 16 : resolvedQuality === 'balanced' ? 48 : 96;\r
  const resolvedCount = Math.max(0, Math.min(maxCap, Math.round(count)));\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
\r
  const freezeParticles =\r
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;\r
  const effectiveFrame = freezeParticles\r
    ? 45\r
    : Math.max(0, frame - resolvedDelay);\r
\r
  const safeLoopFrames = Math.max(1, durationInFrames);\r
  const loopPhase =\r
    ((effectiveFrame % safeLoopFrames) + safeLoopFrames) % safeLoopFrames /\r
    safeLoopFrames;\r
  const loopTheta = loopPhase * Math.PI * 2;\r
  const t = (effectiveFrame / Math.max(1, fps)) * speed;\r
\r
  const originPxX = (origin.x / 100) * canvasWidth;\r
  const originPxY = (origin.y / 100) * canvasHeight;\r
  const safeStrata = Math.max(1, Math.min(3, depthStrata));\r
  const normalizedAvoidRatio =\r
    avoidCenterPct > 1\r
      ? Math.min(0.95, avoidCenterPct / 100)\r
      : Math.max(0, Math.min(0.95, avoidCenterPct));\r
  const quietStrength = normalizedAvoidRatio;\r
\r
  const particles = Array.from({length: resolvedCount}, (_, idx) => {\r
    const r0 = random(\`\${resolvedSeed}-x-\${idx}\`);\r
    const r1 = random(\`\${resolvedSeed}-y-\${idx}\`);\r
    const r2 = random(\`\${resolvedSeed}-vx-\${idx}\`);\r
    const r3 = random(\`\${resolvedSeed}-vy-\${idx}\`);\r
    const r4 = random(\`\${resolvedSeed}-sz-\${idx}\`);\r
    const r5 = random(\`\${resolvedSeed}-ph-\${idx}\`);\r
    const r6 = random(\`\${resolvedSeed}-op-\${idx}\`);\r
\r
    const stratumIndex = safeStrata > 1 ? idx % safeStrata : 0;\r
    const stratumRatio =\r
      safeStrata > 1 ? 0.55 + (stratumIndex / (safeStrata - 1)) * 0.45 : 1;\r
\r
    const size = (minSize + (maxSize - minSize) * r4) * stratumRatio;\r
    const color = palette[idx % palette.length];\r
    const phase = r5 * Math.PI * 2;\r
    const baseOpacity =\r
      (0.35 + 0.55 * r6) * clampedIntensity * (0.55 + 0.45 * stratumRatio);\r
\r
    let px = r0 * canvasWidth;\r
    let py = r1 * canvasHeight;\r
    let vxAngleDeg = 0;\r
    let rotationDeg = 0;\r
    let scaleY = 1;\r
    let opacity = baseOpacity;\r
\r
    if (seamlessLoop) {\r
      const kHarmonic = 1 + (idx % 2);\r
      if (preset === 'electrons') {\r
        const minDim = Math.min(canvasWidth, canvasHeight);\r
        const orbitRx = minDim * (0.14 + r0 * 0.34);\r
        const orbitRy = minDim * (0.09 + r1 * 0.24);\r
        const dir = idx % 2 === 0 ? 1 : -1;\r
        const tilt = (r3 - 0.5) * 0.7;\r
        const lx = orbitRx * Math.cos(dir * loopTheta * kHarmonic + phase);\r
        const ly = orbitRy * Math.sin(dir * loopTheta * kHarmonic + phase);\r
        px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);\r
        py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);\r
        opacity *= 0.65 + 0.35 * Math.sin(loopTheta + phase);\r
      } else {\r
        const cyclesX = preset === 'flow' ? 1 : 0;\r
        const cyclesY = preset === 'sparks' ? -1 : preset === 'confetti' ? 1 : 0;\r
        const uX = wrapModulo(r0 + cyclesX * loopPhase * stratumRatio, 1);\r
        const uY = wrapModulo(r1 + cyclesY * loopPhase * stratumRatio, 1);\r
        const ampX = 24 + r2 * 36;\r
        const ampY = 18 + r3 * 28;\r
        px = wrapModulo(\r
          uX * canvasWidth + Math.sin(loopTheta * kHarmonic + phase) * ampX,\r
          canvasWidth\r
        );\r
        py = wrapModulo(\r
          uY * canvasHeight + Math.cos(loopTheta * kHarmonic + phase) * ampY,\r
          canvasHeight\r
        );\r
        rotationDeg = (r2 * 360 + loopPhase * 360 * kHarmonic) % 360;\r
        vxAngleDeg =\r
          preset === 'sparks'\r
            ? -90 + Math.cos(loopTheta + phase) * 14\r
            : Math.atan2(\r
                Math.sin(loopTheta + phase) * ampY,\r
                Math.cos(loopTheta + phase) * ampX + 40\r
              ) *\r
              (180 / Math.PI);\r
        opacity *= 0.7 + 0.3 * Math.sin(loopTheta + phase);\r
      }\r
    } else if (preset === 'dust' || preset === 'flow') {\r
      const vx =\r
        preset === 'flow' ? (62 + r2 * 45) * stratumRatio : (r2 - 0.5) * 28 * stratumRatio;\r
      const vy =\r
        preset === 'flow'\r
          ? (r3 - 0.5) * 20 * stratumRatio\r
          : (-10 - r3 * 22) * stratumRatio;\r
      const rawDx = vx * t + Math.sin(t * 1.1 + phase) * 26;\r
      const rawDy = vy * t + Math.cos(t * 0.8 + phase) * 18;\r
      px = wrapModulo(px + rawDx, canvasWidth);\r
      py = wrapModulo(py + rawDy, canvasHeight);\r
      vxAngleDeg =\r
        (Math.atan2(\r
          vy - Math.sin(t * 0.8 + phase) * 14.4,\r
          vx + Math.cos(t * 1.1 + phase) * 28.6\r
        ) *\r
          180) /\r
        Math.PI;\r
      opacity *= 0.6 + 0.4 * Math.sin(t * 1.4 + phase);\r
    } else if (preset === 'sparks') {\r
      const vx = (r2 - 0.5) * 45 * stratumRatio;\r
      const vy = (-75 - r3 * 130) * stratumRatio;\r
      px = wrapModulo(\r
        px + vx * t + Math.sin(t * 3.2 + phase) * 18,\r
        canvasWidth\r
      );\r
      py = wrapModulo(py + vy * t, canvasHeight);\r
      vxAngleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;\r
      opacity *= 0.45 + 0.55 * Math.abs(Math.sin(t * 4 + phase));\r
    } else if (preset === 'confetti') {\r
      const cycleSec = 4.2;\r
      const localSec = wrapModulo(t + r5 * cycleSec, cycleSec);\r
      const angle = (r2 - 0.5) * Math.PI * 1.4 - Math.PI / 2;\r
      const launchSpeed = 240 + r3 * 360;\r
      const vx = Math.cos(angle) * launchSpeed;\r
      const vy = Math.sin(angle) * launchSpeed;\r
      const gravity = 280;\r
\r
      px = wrapModulo(\r
        originPxX + vx * localSec + Math.sin(localSec * 4 + phase) * 22,\r
        canvasWidth\r
      );\r
      py = originPxY + vy * localSec + 0.5 * gravity * localSec * localSec;\r
      rotationDeg = (r2 * 360 + localSec * (120 + r3 * 180)) % 360;\r
      scaleY = Math.cos(localSec * 6 + phase);\r
      opacity *=\r
        localSec > cycleSec - 0.6\r
          ? Math.max(0, (cycleSec - localSec) / 0.6)\r
          : 1;\r
    } else {\r
      // electrons: smooth orbital motion around origin\r
      const minDim = Math.min(canvasWidth, canvasHeight);\r
      const orbitRx = minDim * (0.14 + r0 * 0.34);\r
      const orbitRy = minDim * (0.09 + r1 * 0.24);\r
      const omega = (0.7 + r2 * 1.1) * (idx % 2 === 0 ? 1 : -1) * stratumRatio;\r
      const tilt = (r3 - 0.5) * 0.7;\r
      const lx = orbitRx * Math.cos(omega * t + phase);\r
      const ly = orbitRy * Math.sin(omega * t + phase);\r
      px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);\r
      py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);\r
      vxAngleDeg = (omega * t + phase) * (180 / Math.PI) + 90;\r
      opacity *= 0.55 + 0.45 * Math.sin(t * 2.5 + phase);\r
    }\r
\r
    if (edgeFadePx > 0 && preset !== 'confetti' && preset !== 'electrons') {\r
      opacity *= computeEdgeFadeOpacity(\r
        px,\r
        py,\r
        canvasWidth,\r
        canvasHeight,\r
        edgeFadePx\r
      );\r
    }\r
\r
    if (quietStrength > 0.01) {\r
      opacity *= computeQuietZoneAttenuation(\r
        px,\r
        py,\r
        canvasWidth,\r
        canvasHeight,\r
        quietStrength,\r
        0.42\r
      );\r
    }\r
\r
    return {\r
      key: \`p-\${idx}\`,\r
      px,\r
      py,\r
      size,\r
      color,\r
      rotationDeg,\r
      vxAngleDeg,\r
      scaleY,\r
      opacity,\r
    };\r
  });\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height="100%"\r
      viewBox={\`0 0 \${canvasWidth} \${canvasHeight}\`}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      data-particle-preset={preset}\r
      data-particle-shape={resolvedShape}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {particles.map((p) => {\r
        if (p.opacity <= 0.01 || p.py < -40 || p.py > canvasHeight + 40) {\r
          return null;\r
        }\r
        if (resolvedShape === 'rect') {\r
          const w = p.size * 1.6;\r
          const h = p.size * 0.9;\r
          return (\r
            <rect\r
              key={p.key}\r
              x={-w / 2}\r
              y={-h / 2}\r
              width={w}\r
              height={h}\r
              rx={1.5}\r
              fill={p.color}\r
              fillOpacity={p.opacity}\r
              transform={\`translate(\${p.px.toFixed(2)}, \${p.py.toFixed(2)}) rotate(\${p.rotationDeg.toFixed(1)}) scale(1, \${p.scaleY.toFixed(3)})\`}\r
            />\r
          );\r
        }\r
        if (resolvedShape === 'streak') {\r
          const len = p.size * 3.2;\r
          const thick = Math.max(1.5, p.size * 0.45);\r
          return (\r
            <rect\r
              key={p.key}\r
              x={-len / 2}\r
              y={-thick / 2}\r
              width={len}\r
              height={thick}\r
              rx={thick / 2}\r
              fill={p.color}\r
              fillOpacity={p.opacity}\r
              transform={\`translate(\${p.px.toFixed(2)}, \${p.py.toFixed(2)}) rotate(\${p.vxAngleDeg.toFixed(1)})\`}\r
            />\r
          );\r
        }\r
        if (resolvedShape === 'star') {\r
          const rOuter = p.size * 1.45;\r
          const rInner = rOuter * 0.42;\r
          const d = [\r
            \`M 0 \${(-rOuter).toFixed(2)}\`,\r
            \`L \${rInner.toFixed(2)} \${(-rInner).toFixed(2)}\`,\r
            \`L \${rOuter.toFixed(2)} 0\`,\r
            \`L \${rInner.toFixed(2)} \${rInner.toFixed(2)}\`,\r
            \`L 0 \${rOuter.toFixed(2)}\`,\r
            \`L \${(-rInner).toFixed(2)} \${rInner.toFixed(2)}\`,\r
            \`L \${(-rOuter).toFixed(2)} 0\`,\r
            \`L \${(-rInner).toFixed(2)} \${(-rInner).toFixed(2)} Z\`,\r
          ].join(' ');\r
          return (\r
            <path\r
              key={p.key}\r
              d={d}\r
              fill={p.color}\r
              fillOpacity={p.opacity}\r
              transform={\`translate(\${p.px.toFixed(2)}, \${p.py.toFixed(2)})\`}\r
            />\r
          );\r
        }\r
        if (resolvedShape === 'hexagon') {\r
          const r = p.size * 1.3;\r
          const pts = Array.from({length: 6}, (_, k) => {\r
            const a = (k * Math.PI) / 3;\r
            return \`\${(r * Math.cos(a)).toFixed(2)},\${(r * Math.sin(a)).toFixed(2)}\`;\r
          });\r
          return (\r
            <polygon\r
              key={p.key}\r
              points={pts.join(' ')}\r
              fill={p.color}\r
              fillOpacity={p.opacity}\r
              transform={\`translate(\${p.px.toFixed(2)}, \${p.py.toFixed(2)}) rotate(\${p.rotationDeg.toFixed(1)})\`}\r
            />\r
          );\r
        }\r
        return (\r
          <circle\r
            key={p.key}\r
            cx={Number(p.px.toFixed(2))}\r
            cy={Number(p.py.toFixed(2))}\r
            r={p.size}\r
            fill={p.color}\r
            fillOpacity={p.opacity}\r
          />\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};