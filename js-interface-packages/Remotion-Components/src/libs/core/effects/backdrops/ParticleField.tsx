import React from 'react';
import {random} from 'remotion';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {
  computeEdgeFadeOpacity,
  computeQuietZoneAttenuation,
} from './backdropMath';

export type ParticlePreset = 'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow';
export type ParticleShape = 'circle' | 'rect' | 'streak' | 'star' | 'hexagon';

export interface ParticleFieldProps extends BaseEffectProps {
  preset?: ParticlePreset;
  shape?: ParticleShape;
  count?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
  speed?: number;
  origin?: {x: number; y: number};
  /** Depth strata layers (1..3): smaller background particles drift slower and fainter. */
  depthStrata?: 1 | 2 | 3;
  /** Soft fade padding (px) around stage borders to eliminate wrap-around pop-in seams. */
  edgeFadePx?: number;
  /** Attenuates particle opacity inside central focal zone (0..0.9). */
  avoidCenterPct?: number;
  /** Enforces exact phase wrapping across durationInFrames for seamless loops. */
  seamlessLoop?: boolean;
  zIndex?: number;
}

const wrapModulo = (v: number, max: number): number => {
  if (max <= 0) {
    return 0;
  }
  return ((v % max) + max) % max;
};

export const ParticleField: React.FC<ParticleFieldProps> = ({
  preset = 'dust',
  shape,
  count = 36,
  colors,
  minSize = 3,
  maxSize = 9,
  speed = 1,
  origin = {x: 50, y: 50},
  depthStrata = 1,
  edgeFadePx = 64,
  avoidCenterPct = 0,
  seamlessLoop = false,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'particle-field');
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    durationInFrames,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const resolvedShape: ParticleShape =
    shape ?? (preset === 'confetti' ? 'rect' : 'circle');

  const palette =
    colors && colors.length > 0
      ? colors
      : [
          ...(theme.effects?.auroraPalette ??
            theme.colors.seriesPalette.slice(0, 3)),
          theme.colors.warning,
        ];

  const maxCap =
    resolvedQuality === 'fast' ? 16 : resolvedQuality === 'balanced' ? 48 : 96;
  const resolvedCount = Math.max(0, Math.min(maxCap, Math.round(count)));
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  const freezeParticles =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;
  const effectiveFrame = freezeParticles
    ? 45
    : Math.max(0, frame - resolvedDelay);

  const safeLoopFrames = Math.max(1, durationInFrames);
  const loopPhase =
    ((effectiveFrame % safeLoopFrames) + safeLoopFrames) % safeLoopFrames /
    safeLoopFrames;
  const loopTheta = loopPhase * Math.PI * 2;
  const t = (effectiveFrame / Math.max(1, fps)) * speed;

  const originPxX = (origin.x / 100) * canvasWidth;
  const originPxY = (origin.y / 100) * canvasHeight;
  const safeStrata = Math.max(1, Math.min(3, depthStrata));
  const normalizedAvoidRatio =
    avoidCenterPct > 1
      ? Math.min(0.95, avoidCenterPct / 100)
      : Math.max(0, Math.min(0.95, avoidCenterPct));
  const quietStrength = normalizedAvoidRatio;

  const particles = Array.from({length: resolvedCount}, (_, idx) => {
    const r0 = random(`${resolvedSeed}-x-${idx}`);
    const r1 = random(`${resolvedSeed}-y-${idx}`);
    const r2 = random(`${resolvedSeed}-vx-${idx}`);
    const r3 = random(`${resolvedSeed}-vy-${idx}`);
    const r4 = random(`${resolvedSeed}-sz-${idx}`);
    const r5 = random(`${resolvedSeed}-ph-${idx}`);
    const r6 = random(`${resolvedSeed}-op-${idx}`);

    const stratumIndex = safeStrata > 1 ? idx % safeStrata : 0;
    const stratumRatio =
      safeStrata > 1 ? 0.55 + (stratumIndex / (safeStrata - 1)) * 0.45 : 1;

    const size = (minSize + (maxSize - minSize) * r4) * stratumRatio;
    const color = palette[idx % palette.length];
    const phase = r5 * Math.PI * 2;
    const baseOpacity =
      (0.35 + 0.55 * r6) * clampedIntensity * (0.55 + 0.45 * stratumRatio);

    let px = r0 * canvasWidth;
    let py = r1 * canvasHeight;
    let vxAngleDeg = 0;
    let rotationDeg = 0;
    let scaleY = 1;
    let opacity = baseOpacity;

    if (seamlessLoop) {
      const kHarmonic = 1 + (idx % 2);
      if (preset === 'electrons') {
        const minDim = Math.min(canvasWidth, canvasHeight);
        const orbitRx = minDim * (0.14 + r0 * 0.34);
        const orbitRy = minDim * (0.09 + r1 * 0.24);
        const dir = idx % 2 === 0 ? 1 : -1;
        const tilt = (r3 - 0.5) * 0.7;
        const lx = orbitRx * Math.cos(dir * loopTheta * kHarmonic + phase);
        const ly = orbitRy * Math.sin(dir * loopTheta * kHarmonic + phase);
        px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);
        opacity *= 0.65 + 0.35 * Math.sin(loopTheta + phase);
      } else {
        const cyclesX = preset === 'flow' ? 1 : 0;
        const cyclesY = preset === 'sparks' ? -1 : preset === 'confetti' ? 1 : 0;
        const uX = wrapModulo(r0 + cyclesX * loopPhase * stratumRatio, 1);
        const uY = wrapModulo(r1 + cyclesY * loopPhase * stratumRatio, 1);
        const ampX = 24 + r2 * 36;
        const ampY = 18 + r3 * 28;
        px = wrapModulo(
          uX * canvasWidth + Math.sin(loopTheta * kHarmonic + phase) * ampX,
          canvasWidth
        );
        py = wrapModulo(
          uY * canvasHeight + Math.cos(loopTheta * kHarmonic + phase) * ampY,
          canvasHeight
        );
        rotationDeg = (r2 * 360 + loopPhase * 360 * kHarmonic) % 360;
        vxAngleDeg =
          preset === 'sparks'
            ? -90 + Math.cos(loopTheta + phase) * 14
            : Math.atan2(
                Math.sin(loopTheta + phase) * ampY,
                Math.cos(loopTheta + phase) * ampX + 40
              ) *
              (180 / Math.PI);
        opacity *= 0.7 + 0.3 * Math.sin(loopTheta + phase);
      }
    } else if (preset === 'dust' || preset === 'flow') {
      const vx =
        preset === 'flow' ? (62 + r2 * 45) * stratumRatio : (r2 - 0.5) * 28 * stratumRatio;
      const vy =
        preset === 'flow'
          ? (r3 - 0.5) * 20 * stratumRatio
          : (-10 - r3 * 22) * stratumRatio;
      const rawDx = vx * t + Math.sin(t * 1.1 + phase) * 26;
      const rawDy = vy * t + Math.cos(t * 0.8 + phase) * 18;
      px = wrapModulo(px + rawDx, canvasWidth);
      py = wrapModulo(py + rawDy, canvasHeight);
      vxAngleDeg =
        (Math.atan2(
          vy - Math.sin(t * 0.8 + phase) * 14.4,
          vx + Math.cos(t * 1.1 + phase) * 28.6
        ) *
          180) /
        Math.PI;
      opacity *= 0.6 + 0.4 * Math.sin(t * 1.4 + phase);
    } else if (preset === 'sparks') {
      const vx = (r2 - 0.5) * 45 * stratumRatio;
      const vy = (-75 - r3 * 130) * stratumRatio;
      px = wrapModulo(
        px + vx * t + Math.sin(t * 3.2 + phase) * 18,
        canvasWidth
      );
      py = wrapModulo(py + vy * t, canvasHeight);
      vxAngleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;
      opacity *= 0.45 + 0.55 * Math.abs(Math.sin(t * 4 + phase));
    } else if (preset === 'confetti') {
      const cycleSec = 4.2;
      const localSec = wrapModulo(t + r5 * cycleSec, cycleSec);
      const angle = (r2 - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const launchSpeed = 240 + r3 * 360;
      const vx = Math.cos(angle) * launchSpeed;
      const vy = Math.sin(angle) * launchSpeed;
      const gravity = 280;

      px = wrapModulo(
        originPxX + vx * localSec + Math.sin(localSec * 4 + phase) * 22,
        canvasWidth
      );
      py = originPxY + vy * localSec + 0.5 * gravity * localSec * localSec;
      rotationDeg = (r2 * 360 + localSec * (120 + r3 * 180)) % 360;
      scaleY = Math.cos(localSec * 6 + phase);
      opacity *=
        localSec > cycleSec - 0.6
          ? Math.max(0, (cycleSec - localSec) / 0.6)
          : 1;
    } else {
      // electrons: smooth orbital motion around origin
      const minDim = Math.min(canvasWidth, canvasHeight);
      const orbitRx = minDim * (0.14 + r0 * 0.34);
      const orbitRy = minDim * (0.09 + r1 * 0.24);
      const omega = (0.7 + r2 * 1.1) * (idx % 2 === 0 ? 1 : -1) * stratumRatio;
      const tilt = (r3 - 0.5) * 0.7;
      const lx = orbitRx * Math.cos(omega * t + phase);
      const ly = orbitRy * Math.sin(omega * t + phase);
      px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
      py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      vxAngleDeg = (omega * t + phase) * (180 / Math.PI) + 90;
      opacity *= 0.55 + 0.45 * Math.sin(t * 2.5 + phase);
    }

    if (edgeFadePx > 0 && preset !== 'confetti' && preset !== 'electrons') {
      opacity *= computeEdgeFadeOpacity(
        px,
        py,
        canvasWidth,
        canvasHeight,
        edgeFadePx
      );
    }

    if (quietStrength > 0.01) {
      opacity *= computeQuietZoneAttenuation(
        px,
        py,
        canvasWidth,
        canvasHeight,
        quietStrength,
        0.42
      );
    }

    return {
      key: `p-${idx}`,
      px,
      py,
      size,
      color,
      rotationDeg,
      vxAngleDeg,
      scaleY,
      opacity,
    };
  });

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-particle-preset={preset}
      data-particle-shape={resolvedShape}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      {particles.map((p) => {
        if (p.opacity <= 0.01 || p.py < -40 || p.py > canvasHeight + 40) {
          return null;
        }
        if (resolvedShape === 'rect') {
          const w = p.size * 1.6;
          const h = p.size * 0.9;
          return (
            <rect
              key={p.key}
              x={-w / 2}
              y={-h / 2}
              width={w}
              height={h}
              rx={1.5}
              fill={p.color}
              fillOpacity={p.opacity}
              transform={`translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.rotationDeg.toFixed(1)}) scale(1, ${p.scaleY.toFixed(3)})`}
            />
          );
        }
        if (resolvedShape === 'streak') {
          const len = p.size * 3.2;
          const thick = Math.max(1.5, p.size * 0.45);
          return (
            <rect
              key={p.key}
              x={-len / 2}
              y={-thick / 2}
              width={len}
              height={thick}
              rx={thick / 2}
              fill={p.color}
              fillOpacity={p.opacity}
              transform={`translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.vxAngleDeg.toFixed(1)})`}
            />
          );
        }
        if (resolvedShape === 'star') {
          const rOuter = p.size * 1.45;
          const rInner = rOuter * 0.42;
          const d = [
            `M 0 ${(-rOuter).toFixed(2)}`,
            `L ${rInner.toFixed(2)} ${(-rInner).toFixed(2)}`,
            `L ${rOuter.toFixed(2)} 0`,
            `L ${rInner.toFixed(2)} ${rInner.toFixed(2)}`,
            `L 0 ${rOuter.toFixed(2)}`,
            `L ${(-rInner).toFixed(2)} ${rInner.toFixed(2)}`,
            `L ${(-rOuter).toFixed(2)} 0`,
            `L ${(-rInner).toFixed(2)} ${(-rInner).toFixed(2)} Z`,
          ].join(' ');
          return (
            <path
              key={p.key}
              d={d}
              fill={p.color}
              fillOpacity={p.opacity}
              transform={`translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)})`}
            />
          );
        }
        if (resolvedShape === 'hexagon') {
          const r = p.size * 1.3;
          const pts = Array.from({length: 6}, (_, k) => {
            const a = (k * Math.PI) / 3;
            return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
          });
          return (
            <polygon
              key={p.key}
              points={pts.join(' ')}
              fill={p.color}
              fillOpacity={p.opacity}
              transform={`translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.rotationDeg.toFixed(1)})`}
            />
          );
        }
        return (
          <circle
            key={p.key}
            cx={Number(p.px.toFixed(2))}
            cy={Number(p.py.toFixed(2))}
            r={p.size}
            fill={p.color}
            fillOpacity={p.opacity}
          />
        );
      })}
    </svg>
  );
};
