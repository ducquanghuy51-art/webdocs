import React, {useMemo} from 'react';
import {
  Point2D,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {usePhysicsStage} from '../contexts/PhysicsContext';

export interface WaveVisualizerProps {
  amplitude: number;
  wavelength: number;
  frequency: number;
  xRange: [number, number];
  yOffset?: number;
  samples?: number;
  showParticles?: boolean;
  particleCount?: number;
  color?: string;
  label?: string;
  delayFrames?: number;
}

export const WaveVisualizer: React.FC<WaveVisualizerProps> = ({
  amplitude,
  wavelength,
  frequency,
  xRange,
  yOffset = 0,
  samples = 140,
  showParticles = true,
  particleCount = 15,
  color,
  label,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * frequency;

  const wavePath = useMemo(() => {
    const pts: Point2D[] = [];
    const safeSamples = Math.max(4, samples);
    const [xMin, xMax] = xRange;
    for (let i = 0; i <= safeSamples; i++) {
      const x = xMin + ((xMax - xMin) * i) / safeSamples;
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);
      pts.push({x: toSvgX(x), y: toSvgY(y)});
    }
    return pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
  }, [xRange, samples, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);

  const particles = useMemo(() => {
    if (!showParticles) {
      return [];
    }
    const items: Point2D[] = [];
    const [xMin, xMax] = xRange;
    const count = Math.max(2, particleCount);
    for (let i = 0; i < count; i++) {
      const x = xMin + ((xMax - xMin) * i) / (count - 1);
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);
      items.push({x: toSvgX(x), y: toSvgY(y)});
    }
    return items;
  }, [showParticles, xRange, particleCount, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);

  return (
    <g>
      <line
        x1={toSvgX(xRange[0])}
        y1={toSvgY(yOffset)}
        x2={toSvgX(xRange[1])}
        y2={toSvgY(yOffset)}
        stroke={theme.colors.border}
        strokeWidth={2}
        strokeDasharray="6 6"
      />
      <path d={wavePath} fill="none" stroke={resolvedColor} strokeWidth={4} strokeLinecap="round" />
      {particles.map((pt, idx) => (
        <circle key={`wp-${idx}`} cx={pt.x} cy={pt.y} r={6} fill={theme.colors.tones.warning.ink} />
      ))}
      {label && (
        <SvgLatex
          latex={label}
          x={toSvgX(xRange[0])}
          y={toSvgY(yOffset + amplitude) - 34}
          fontSize={26}
          color={resolvedColor}
          anchor="start"
          boxWidth={480}
        />
      )}
    </g>
  );
};
