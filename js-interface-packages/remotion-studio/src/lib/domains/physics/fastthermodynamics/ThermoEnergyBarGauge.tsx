import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface ThermoEnergyBarGaugeProps {
  omega?: number;
  amplitude?: number;
  phase?: number;
  kineticFn?: (t: number) => number;
  potentialFn?: (t: number) => number;
  maxEnergy?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  title?: string;
  kineticLabel?: string;
  potentialLabel?: string;
  totalLabel?: string;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const ThermoEnergyBarGauge: React.FC<ThermoEnergyBarGaugeProps> = ({
  omega = Math.PI,
  amplitude = 1,
  phase = 0,
  kineticFn,
  potentialFn,
  maxEnergy,
  x = 0,
  y = 0,
  width = 230,
  height = 250,
  title = 'Cơ năng',
  kineticLabel = 'W_{\\text{đ}}',
  potentialLabel = 'W_t',
  totalLabel = 'W',
  delayFrames = 0,
  ariaLabel = 'Mechanical energy bar gauge',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  let kinetic = 0;
  let potential = 0;

  if (kineticFn || potentialFn) {
    kinetic = Math.max(0, kineticFn ? kineticFn(t) : 0);
    potential = Math.max(0, potentialFn ? potentialFn(t) : 0);
  } else {
    const theta = omega * t + phase;
    const totalNorm = Math.max(1e-6, 0.5 * Math.pow(omega * amplitude, 2));
    potential = totalNorm * Math.pow(Math.cos(theta), 2);
    kinetic = totalNorm * Math.pow(Math.sin(theta), 2);
  }

  const total = kinetic + potential;
  const scaleMax = Math.max(1e-6, maxEnergy ?? total);

  const headerH = title ? 36 : 16;
  const footerH = 44;
  const padX = 24;
  const plotH = Math.max(60, height - headerH - footerH - 12);
  const baseY = headerH + plotH;
  const innerW = width - padX * 2;
  const barW = Math.min(34, innerW / 4.2);
  const gap = (innerW - barW * 3) / 2;

  const bars = [
    {key: 'ke', value: kinetic, label: kineticLabel, color: theme.colors.tones.success.ink},
    {key: 'pe', value: potential, label: potentialLabel, color: theme.colors.tones.warning.ink},
    {key: 'tot', value: total, label: totalLabel, color: theme.colors.accent},
  ];

  const gaugeContent = (
    <g transform={stageCtx ? `translate(${x}, ${y})` : undefined} style={stageCtx ? style : undefined}>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={12}
        fill={theme.colors.surfaceOverlay}
        stroke={theme.colors.border}
        strokeWidth={1.8}
      />

      {title && (
        <text
          x={width / 2}
          y={24}
          textAnchor="middle"
          fill={theme.colors.textSecondary}
          fontSize={16}
          fontWeight={theme.fonts.displayWeight}
          fontFamily={theme.fonts.display}
        >
          {title}
        </text>
      )}

      {/* Baseline */}
      <line
        x1={padX - 6}
        y1={baseY}
        x2={width - padX + 6}
        y2={baseY}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />

      {bars.map((bar, idx) => {
        const bx = padX + idx * (barW + gap);
        const ratio = Math.max(0, Math.min(1, bar.value / scaleMax));
        const bh = ratio * plotH;
        const by = baseY - bh;

        return (
          <g key={bar.key}>
            <rect
              x={bx}
              y={headerH}
              width={barW}
              height={plotH}
              rx={5}
              fill={theme.colors.grid}
              fillOpacity={0.4}
            />
            {bh > 1 && (
              <rect
                x={bx}
                y={by}
                width={barW}
                height={bh}
                rx={5}
                fill={bar.color}
              />
            )}
            <SvgLatex
              latex={bar.label}
              x={bx + barW / 2}
              y={baseY + 23}
              fontSize={19}
              color={bar.color}
            />
          </g>
        );
      })}
    </g>
  );

  if (stageCtx) {
    return gaugeContent;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {gaugeContent}
    </svg>
  );
};
