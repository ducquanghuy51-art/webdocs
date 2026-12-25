import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface PhasorVector {
  id: string;
  amplitude: number;
  omega: number;
  phase0: number;
  label?: string;
  color?: string;
}

export interface WavePhasorDiagramProps {
  phasors: PhasorVector[];
  showResultant?: boolean;
  resultantLabel?: string;
  resultantColor?: string;
  showProjectionAxis?: boolean;
  axisLabel?: string;
  highlightSector?: [number, number];
  radiusPx?: number;
  cx?: number;
  cy?: number;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const renderPhasorArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth: number
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(14, len * 0.35);
  return (
    <>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`}
        fill={color}
      />
    </>
  );
};

export const WavePhasorDiagram: React.FC<WavePhasorDiagramProps> = ({
  phasors,
  showResultant = false,
  resultantLabel = 'A',
  resultantColor,
  showProjectionAxis = true,
  axisLabel = 'x',
  highlightSector,
  radiusPx = 175,
  cx,
  cy,
  halo = true,
  delayFrames = 0,
  width = 620,
  height = 540,
  ariaLabel = 'Fresnel phasor diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedCx = cx ?? (stageCtx ? stageCtx.origin[0] : width / 2);
  const resolvedCy = cy ?? (stageCtx ? stageCtx.origin[1] : height / 2);
  const timeScale = stageCtx ? stageCtx.timeScale : 1;

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const palette = [
    theme.colors.accent,
    theme.colors.tones.warning.ink,
    theme.colors.tones.success.ink,
    theme.colors.series[1] ?? theme.colors.tones.danger.ink,
  ];
  const resolvedResColor = resultantColor ?? theme.colors.tones.danger.ink;

  const phasorStates = phasors.map((p, idx) => {
    const angle = p.omega * t + p.phase0;
    return {
      ...p,
      angle,
      color: p.color ?? palette[idx % palette.length],
    };
  });

  const sumXUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.cos(p.angle), 0);
  const sumYUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.sin(p.angle), 0);
  const resAmplitude = Math.hypot(sumXUnit, sumYUnit);

  const maxAmp = Math.max(
    1e-6,
    ...phasorStates.map((p) => p.amplitude),
    showResultant ? resAmplitude : 0
  );

  // Highlighted angular sector [phiStart, phiEnd] in standard CCW radians
  const renderSector = () => {
    if (!highlightSector) return null;
    const [a1, a2] = highlightSector;
    let sweep = a2 - a1;
    while (sweep < 0) sweep += 2 * Math.PI;
    while (sweep > 2 * Math.PI) sweep -= 2 * Math.PI;
    if (sweep < 0.01) return null;

    const r = radiusPx;
    const x1 = resolvedCx + r * Math.cos(a1);
    const y1 = resolvedCy - r * Math.sin(a1);
    const x2 = resolvedCx + r * Math.cos(a1 + sweep);
    const y2 = resolvedCy - r * Math.sin(a1 + sweep);
    const largeArc = sweep > Math.PI ? 1 : 0;
    // CCW in math corresponds to sweepFlag=0 in SVG (since y is flipped)
    const d = `M ${resolvedCx} ${resolvedCy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;

    return (
      <path
        d={d}
        fill={theme.colors.accent}
        fillOpacity={0.16}
        stroke={theme.colors.accent}
        strokeOpacity={0.45}
        strokeWidth={1.6}
      />
    );
  };

  const axisExtent = radiusPx + 56;
  const resTipX = resolvedCx + (sumXUnit / maxAmp) * radiusPx;
  const resTipY = resolvedCy - (sumYUnit / maxAmp) * radiusPx;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {renderSector()}

      {/* Outer circle */}
      <circle
        cx={resolvedCx}
        cy={resolvedCy}
        r={radiusPx}
        fill="none"
        stroke={theme.colors.border}
        strokeWidth={2.5}
      />

      {/* Concentric amplitude circles for secondary phasors */}
      {phasorStates.map((p) => {
        const r = (p.amplitude / maxAmp) * radiusPx;
        if (Math.abs(r - radiusPx) < 6 || r < 14) return null;
        return (
          <circle
            key={`circle-${p.id}`}
            cx={resolvedCx}
            cy={resolvedCy}
            r={r}
            fill="none"
            stroke={p.color}
            strokeOpacity={0.25}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
        );
      })}

      {/* Vertical reference axis */}
      <line
        x1={resolvedCx}
        y1={resolvedCy + radiusPx + 24}
        x2={resolvedCx}
        y2={resolvedCy - radiusPx - 28}
        stroke={theme.colors.grid}
        strokeWidth={1.8}
        strokeDasharray="5 5"
      />

      {/* Horizontal Ox axis */}
      <line
        x1={resolvedCx - axisExtent}
        y1={resolvedCy}
        x2={resolvedCx + axisExtent}
        y2={resolvedCy}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />
      <polygon
        points={`${resolvedCx + axisExtent + 10},${resolvedCy} ${resolvedCx + axisExtent - 4},${resolvedCy - 6} ${resolvedCx + axisExtent - 4},${resolvedCy + 6}`}
        fill={theme.colors.axis}
      />

      <SvgLatex
        latex="O"
        x={resolvedCx - 16}
        y={resolvedCy + 20}
        fontSize={20}
        color={theme.colors.textSecondary}
        halo={halo}
      />
      <SvgLatex
        latex="-A"
        x={resolvedCx - radiusPx - 20}
        y={resolvedCy + 22}
        fontSize={19}
        color={theme.colors.textSecondary}
        halo={halo}
      />
      <SvgLatex
        latex="A"
        x={resolvedCx + radiusPx + 14}
        y={resolvedCy + 22}
        fontSize={19}
        color={theme.colors.textSecondary}
        halo={halo}
      />
      {axisLabel && (
        <SvgLatex
          latex={axisLabel}
          x={resolvedCx + axisExtent + 22}
          y={resolvedCy + 4}
          fontSize={23}
          color={theme.colors.textPrimary}
          halo={halo}
        />
      )}

      {/* Parallelogram guides when summing 2 phasors */}
      {showResultant && phasorStates.length === 2 && (
        <g opacity={0.75}>
          {phasorStates.map((p) => {
            const r = (p.amplitude / maxAmp) * radiusPx;
            const px = resolvedCx + r * Math.cos(p.angle);
            const py = resolvedCy - r * Math.sin(p.angle);
            return (
              <line
                key={`p-guide-${p.id}`}
                x1={px}
                y1={py}
                x2={resTipX}
                y2={resTipY}
                stroke={theme.colors.textSecondary}
                strokeWidth={1.8}
                strokeDasharray="6 5"
              />
            );
          })}
        </g>
      )}

      {/* Individual rotating phasors */}
      {phasorStates.map((p) => {
        const r = (p.amplitude / maxAmp) * radiusPx;
        const tipX = resolvedCx + r * Math.cos(p.angle);
        const tipY = resolvedCy - r * Math.sin(p.angle);
        const labelR = r + 24;
        const labelX = resolvedCx + labelR * Math.cos(p.angle);
        const labelY = resolvedCy - labelR * Math.sin(p.angle);

        return (
          <g key={`phasor-${p.id}`}>
            {showProjectionAxis && (
              <>
                <line
                  x1={tipX}
                  y1={tipY}
                  x2={tipX}
                  y2={resolvedCy}
                  stroke={p.color}
                  strokeOpacity={0.7}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <circle
                  cx={tipX}
                  cy={resolvedCy}
                  r={6}
                  fill={p.color}
                  stroke={theme.colors.background}
                  strokeWidth={2}
                />
              </>
            )}

            {renderPhasorArrow(resolvedCx, resolvedCy, tipX, tipY, p.color, 3.8)}

            {p.label && (
              <SvgLatex
                latex={p.label}
                x={labelX}
                y={labelY}
                fontSize={22}
                color={p.color}
                halo={halo}
              />
            )}
          </g>
        );
      })}

      {/* Resultant phasor */}
      {showResultant && phasorStates.length >= 2 && resAmplitude > 1e-4 && (
        <g>
          {showProjectionAxis && (
            <>
              <line
                x1={resTipX}
                y1={resTipY}
                x2={resTipX}
                y2={resolvedCy}
                stroke={resolvedResColor}
                strokeWidth={2.2}
                strokeDasharray="6 5"
              />
              <circle
                cx={resTipX}
                cy={resolvedCy}
                r={7}
                fill={resolvedResColor}
                stroke={theme.colors.background}
                strokeWidth={2}
              />
            </>
          )}
          {renderPhasorArrow(resolvedCx, resolvedCy, resTipX, resTipY, resolvedResColor, 4.6)}
          {resultantLabel && (
            <SvgLatex
              latex={resultantLabel}
              x={resolvedCx + ((sumXUnit / maxAmp) * radiusPx) * 1.15}
              y={resolvedCy - ((sumYUnit / maxAmp) * radiusPx) * 1.15}
              fontSize={24}
              color={resolvedResColor}
              halo={halo}
            />
          )}
        </g>
      )}

      {/* Center pivot */}
      <circle cx={resolvedCx} cy={resolvedCy} r={5} fill={theme.colors.textPrimary} />
    </g>
  );

  if (stageCtx) {
    return innerContent;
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
      {innerContent}
    </svg>
  );
};
