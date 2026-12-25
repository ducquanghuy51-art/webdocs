import React, {useMemo} from 'react';
import {
  Point2D,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {usePhysicsStage} from '../contexts/PhysicsContext';

export interface MechTrajectoryMotionProps {
  positionAt: (t: number) => [number, number];
  velocityAt?: (t: number) => [number, number];
  accelerationAt?: (t: number) => [number, number];
  maxTimeSec?: number;
  samples?: number;
  showTrail?: boolean;
  showGuidePath?: boolean;
  showVelocity?: boolean;
  showAcceleration?: boolean;
  vectorScale?: number;
  strobeInterval?: number;
  showProjections?: boolean;
  objectRadius?: number;
  color?: string;
  label?: string;
  delayFrames?: number;
}

const renderSmallArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  latex: string
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 6) {
    return null;
  }
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 11;
  const lx = x2 - head * Math.cos(angle - Math.PI / 6);
  const ly = y2 - head * Math.sin(angle - Math.PI / 6);
  const rx = x2 - head * Math.cos(angle + Math.PI / 6);
  const ry = y2 - head * Math.sin(angle + Math.PI / 6);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${lx},${ly} ${rx},${ry}`} fill={color} />
      <SvgLatex
        latex={latex}
        x={x2 + Math.cos(angle) * 18}
        y={y2 + Math.sin(angle) * 18}
        fontSize={21}
        color={color}
        halo
      />
    </g>
  );
};

export const MechTrajectoryMotion: React.FC<MechTrajectoryMotionProps> = ({
  positionAt,
  velocityAt,
  accelerationAt,
  maxTimeSec,
  samples = 80,
  showTrail = true,
  showGuidePath = true,
  showVelocity = false,
  showAcceleration = false,
  vectorScale = 0.22,
  strobeInterval,
  showProjections = false,
  objectRadius = 14,
  color,
  label,
  delayFrames = 0,
}) => {
  const effMaxTime = maxTimeSec ?? 3;
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();

  const t = Math.min(effMaxTime, (Math.max(0, frame - delayFrames) / fps) * timeScale);

  const guidePath = useMemo(() => {
    const pts: Point2D[] = [];
    const safeSamples = Math.max(2, samples);
    for (let i = 0; i <= safeSamples; i++) {
      const sampleT = (effMaxTime * i) / safeSamples;
      const [px, py] = positionAt(sampleT);
      pts.push({x: toSvgX(px), y: toSvgY(py)});
    }
    return pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
  }, [positionAt, effMaxTime, samples, toSvgX, toSvgY]);

  const trailPath = useMemo(() => {
    if (t <= 0) {
      return '';
    }
    const pts: Point2D[] = [];
    const trailSteps = Math.max(2, Math.round((t / Math.max(0.01, effMaxTime)) * samples));
    for (let i = 0; i <= trailSteps; i++) {
      const sampleT = (t * i) / trailSteps;
      const [px, py] = positionAt(sampleT);
      pts.push({x: toSvgX(px), y: toSvgY(py)});
    }
    return pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
  }, [positionAt, t, effMaxTime, samples, toSvgX, toSvgY]);

  const strobeDots = useMemo(() => {
    if (!strobeInterval || strobeInterval <= 0) {
      return [];
    }
    const dots: Array<{x: number; y: number; opacity: number}> = [];
    for (let st = 0; st < t - 1e-4 && dots.length < 80; st += strobeInterval) {
      const [px, py] = positionAt(st);
      dots.push({
        x: toSvgX(px),
        y: toSvgY(py),
        opacity: 0.25 + 0.45 * (st / Math.max(0.01, t)),
      });
    }
    return dots;
  }, [strobeInterval, t, positionAt, toSvgX, toSvgY]);

  const [currX, currY] = positionAt(t);
  const svgX = toSvgX(currX);
  const svgY = toSvgY(currY);

  // Instantaneous velocity & acceleration
  const dt = 0.01;
  const [vx, vy] = useMemo(() => {
    if (!showVelocity) return [0, 0];
    if (velocityAt) return velocityAt(t);
    const t0 = Math.max(0, t - dt);
    const t1 = Math.min(effMaxTime, t + dt);
    const span = Math.max(1e-5, t1 - t0);
    const [x0, y0] = positionAt(t0);
    const [x1, y1] = positionAt(t1);
    return [(x1 - x0) / span, (y1 - y0) / span];
  }, [showVelocity, velocityAt, positionAt, t, effMaxTime]);

  const [ax, ay] = useMemo(() => {
    if (!showAcceleration) return [0, 0];
    if (accelerationAt) return accelerationAt(t);
    const t0 = Math.max(0, t - dt);
    const t1 = Math.min(effMaxTime, t + dt);
    const span = Math.max(1e-5, t1 - t0);
    const [x0, y0] = positionAt(t0);
    const [xm, ym] = positionAt(t);
    const [x1, y1] = positionAt(t1);
    return [
      (x1 - 2 * xm + x0) / (0.25 * span * span),
      (y1 - 2 * ym + y0) / (0.25 * span * span),
    ];
  }, [showAcceleration, accelerationAt, positionAt, t, effMaxTime]);

  const zeroX = toSvgX(0);
  const zeroY = toSvgY(0);

  return (
    <g>
      {showGuidePath && (
        <path
          d={guidePath}
          fill="none"
          stroke={theme.colors.border}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      )}
      {showTrail && trailPath && (
        <path
          d={trailPath}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={4}
          strokeLinecap="round"
        />
      )}

      {showProjections && (
        <g opacity={0.65}>
          <line x1={svgX} y1={svgY} x2={svgX} y2={zeroY} stroke={theme.colors.textSecondary} strokeWidth={1.8} strokeDasharray="5 5" />
          <line x1={svgX} y1={svgY} x2={zeroX} y2={svgY} stroke={theme.colors.textSecondary} strokeWidth={1.8} strokeDasharray="5 5" />
        </g>
      )}

      {strobeDots.map((d, idx) => (
        <circle
          key={`st-${idx}`}
          cx={d.x}
          cy={d.y}
          r={Math.max(5, objectRadius * 0.6)}
          fill={resolvedColor}
          opacity={d.opacity}
        />
      ))}

      <circle cx={svgX} cy={svgY} r={objectRadius} fill={resolvedColor} />
      <circle cx={svgX} cy={svgY} r={objectRadius + 6} fill="none" stroke={resolvedColor} opacity={0.35} strokeWidth={2} />

      {showVelocity &&
        renderSmallArrow(
          svgX,
          svgY,
          toSvgX(currX + vx * vectorScale),
          toSvgY(currY + vy * vectorScale),
          theme.colors.tones.success.ink,
          '\\vec{v}'
        )}

      {showAcceleration &&
        renderSmallArrow(
          svgX,
          svgY,
          toSvgX(currX + ax * vectorScale),
          toSvgY(currY + ay * vectorScale),
          theme.colors.tones.danger.ink,
          '\\vec{a}'
        )}

      {label && (
        <SvgLatex
          latex={label}
          x={svgX}
          y={svgY - objectRadius - 24}
          fontSize={24}
          color={resolvedColor}
          anchor="center"
          halo
        />
      )}
    </g>
  );
};
