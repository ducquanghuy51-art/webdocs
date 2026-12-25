import React, {useContext, useMemo} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export type CircuitElementType =
  | 'battery'
  | 'ac-source'
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'ammeter'
  | 'voltmeter'
  | 'bulb'
  | 'switch'
  | 'wire';

export interface CircuitBranch {
  id: string;
  from: [number, number];
  to: [number, number];
  type: CircuitElementType;
  label?: string;
  /** Scalar DC current or time-varying I(t); non-zero values animate charge flow along this branch */
  current?: number | ((t: number) => number);
  /** Switch state when type === 'switch' */
  switchClosed?: boolean | ((t: number) => boolean);
  /** Reading displayed beside 'ammeter' or 'voltmeter' */
  meterReading?: string;
  resistorStyle?: 'iec' | 'zigzag';
  color?: string;
}

export interface EmElectricCircuitProps {
  branches: CircuitBranch[];
  cellSize?: number;
  resistorStyle?: 'iec' | 'zigzag';
  showChargeFlow?: boolean;
  showJunctions?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const EmElectricCircuit: React.FC<EmElectricCircuitProps> = ({
  branches,
  cellSize = 160,
  resistorStyle = 'iec',
  showChargeFlow = true,
  showJunctions = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = 'Electrical circuit schematic',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const {mapX, mapY} = useMemo(() => {
    if (stageCtx) {
      return {mapX: stageCtx.toSvgX, mapY: stageCtx.toSvgY};
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const b of branches) {
      minX = Math.min(minX, b.from[0], b.to[0]);
      maxX = Math.max(maxX, b.from[0], b.to[0]);
      minY = Math.min(minY, b.from[1], b.to[1]);
      maxY = Math.max(maxY, b.from[1], b.to[1]);
    }
    if (!Number.isFinite(minX)) {
      return {mapX: (x: number) => width / 2 + x * cellSize, mapY: (y: number) => height / 2 - y * cellSize};
    }
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const scale = Math.min((width - 240) / spanX, (height - 200) / spanY, cellSize);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    return {
      mapX: (x: number) => width / 2 + (x - midX) * scale,
      mapY: (y: number) => height / 2 - (y - midY) * scale,
    };
  }, [stageCtx, branches, width, height, cellSize]);

  // Count node degrees so junctions (>= 3 connected branches) render crisp solder dots
  const junctions = useMemo(() => {
    const counts = new Map<string, {coord: [number, number]; count: number}>();
    for (const b of branches) {
      for (const pt of [b.from, b.to]) {
        const key = `${pt[0].toFixed(3)},${pt[1].toFixed(3)}`;
        const entry = counts.get(key);
        if (entry) {
          entry.count += 1;
        } else {
          counts.set(key, {coord: pt, count: 1});
        }
      }
    }
    return Array.from(counts.values()).filter((item) => item.count >= 3);
  }, [branches]);

  const computeFlowPhase = (cur: number | ((tau: number) => number) | undefined): {val: number; phase: number} => {
    if (cur === undefined) return {val: 0, phase: 0};
    if (typeof cur === 'number') {
      return {val: cur, phase: cur * t * 0.35};
    }
    const curVal = cur(t);
    const steps = 20;
    const dt = t / steps;
    let integral = 0;
    for (let i = 0; i < steps; i++) {
      integral += cur((i + 0.5) * dt) * dt;
    }
    return {val: curVal, phase: integral * 0.35};
  };

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {branches.map((b) => {
        const x1 = mapX(b.from[0]);
        const y1 = mapY(b.from[1]);
        const x2 = mapX(b.to[0]);
        const y2 = mapY(b.to[1]);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        if (len < 2) return null;

        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

        const wireColor = b.color ?? theme.colors.textPrimary;
        const gap = b.type === 'wire' ? 0 : Math.min(58, len * 0.44);
        const halfGap = gap / 2;
        const leftEnd = {x: mx - ux * halfGap, y: my - uy * halfGap};
        const rightStart = {x: mx + ux * halfGap, y: my + uy * halfGap};

        const isClosed =
          b.type === 'switch'
            ? typeof b.switchClosed === 'function'
              ? b.switchClosed(t)
              : (b.switchClosed ?? true)
            : true;

        const {val: curVal, phase: flowPhase} = computeFlowPhase(b.current);
        const effResStyle = b.resistorStyle ?? resistorStyle;

        // Place charge carrier dots along wires when current flows
        const dotCount = Math.max(2, Math.floor(len / 48));
        const normalizedShift = ((flowPhase % 1) + 1) % 1;

        const renderElementBody = () => {
          switch (b.type) {
            case 'wire':
              return null;
            case 'battery':
              return (
                <>
                  <line x1={-halfGap} y1={0} x2={-8} y2={0} stroke={wireColor} strokeWidth={3} />
                  <line x1={8} y1={0} x2={halfGap} y2={0} stroke={wireColor} strokeWidth={3} />
                  {/* Positive long thin plate */}
                  <line x1={-8} y1={-22} x2={-8} y2={22} stroke={theme.colors.tones.danger.ink} strokeWidth={3} />
                  {/* Negative short thick plate */}
                  <line x1={8} y1={-12} x2={8} y2={12} stroke={wireColor} strokeWidth={5.5} />
                  <text
                    x={-18}
                    y={-15}
                    textAnchor="middle"
                    fill={theme.colors.tones.danger.ink}
                    fontSize={14}
                    fontWeight={600}
                  >
                    +
                  </text>
                </>
              );
            case 'ac-source':
              return (
                <>
                  <circle
                    cx={0}
                    cy={0}
                    r={22}
                    fill={theme.colors.background}
                    stroke={wireColor}
                    strokeWidth={3}
                  />
                  <path
                    d="M -11 0 Q -5.5 -10 0 0 T 11 0"
                    fill="none"
                    stroke={theme.colors.accent}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                </>
              );
            case 'resistor':
              if (effResStyle === 'zigzag') {
                return (
                  <path
                    d={`M ${-halfGap} 0 L -21 0 L -15 -11 L -5 11 L 5 -11 L 15 11 L 21 0 L ${halfGap} 0`}
                    fill="none"
                    stroke={wireColor}
                    strokeWidth={3}
                    strokeLinejoin="round"
                  />
                );
              }
              return (
                <rect
                  x={-26}
                  y={-11}
                  width={52}
                  height={22}
                  rx={2}
                  fill={theme.colors.background}
                  stroke={wireColor}
                  strokeWidth={3}
                />
              );
            case 'capacitor':
              return (
                <>
                  <line x1={-halfGap} y1={0} x2={-7} y2={0} stroke={wireColor} strokeWidth={3} />
                  <line x1={7} y1={0} x2={halfGap} y2={0} stroke={wireColor} strokeWidth={3} />
                  <line x1={-7} y1={-20} x2={-7} y2={20} stroke={theme.colors.accent} strokeWidth={3.5} />
                  <line x1={7} y1={-20} x2={7} y2={20} stroke={theme.colors.accent} strokeWidth={3.5} />
                </>
              );
            case 'inductor':
              return (
                <path
                  d={`M ${-halfGap} 0 L -24 0 A 6 9 0 0 1 -12 0 A 6 9 0 0 1 0 0 A 6 9 0 0 1 12 0 A 6 9 0 0 1 24 0 L ${halfGap} 0`}
                  fill="none"
                  stroke={wireColor}
                  strokeWidth={3}
                />
              );
            case 'ammeter':
            case 'voltmeter':
              return (
                <>
                  <circle
                    cx={0}
                    cy={0}
                    r={21}
                    fill={theme.colors.background}
                    stroke={b.type === 'ammeter' ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink}
                    strokeWidth={3}
                  />
                  <g transform={`rotate(${-angleDeg})`}>
                    <text
                      x={0}
                      y={6}
                      textAnchor="middle"
                      fill={b.type === 'ammeter' ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink}
                      fontSize={20}
                      fontWeight={600}
                      fontFamily={theme.fonts.body}
                    >
                      {b.type === 'ammeter' ? 'A' : 'V'}
                    </text>
                  </g>
                </>
              );
            case 'bulb': {
              const glow = Math.min(1, Math.abs(curVal) / 1.2);
              return (
                <>
                  {glow > 0.05 && (
                    <circle
                      cx={0}
                      cy={0}
                      r={32}
                      fill={theme.colors.tones.warning.ink}
                      fillOpacity={0.28 * glow}
                    />
                  )}
                  <circle
                    cx={0}
                    cy={0}
                    r={20}
                    fill={glow > 0.1 ? theme.colors.tones.warning.ink : theme.colors.background}
                    fillOpacity={glow > 0.1 ? 0.2 + 0.55 * glow : 1}
                    stroke={wireColor}
                    strokeWidth={3}
                  />
                  <line x1={-12} y1={-12} x2={12} y2={12} stroke={wireColor} strokeWidth={2.4} />
                  <line x1={-12} y1={12} x2={12} y2={-12} stroke={wireColor} strokeWidth={2.4} />
                </>
              );
            }
            case 'switch':
              return (
                <>
                  <circle cx={-20} cy={0} r={4.5} fill={wireColor} />
                  <circle cx={20} cy={0} r={4.5} fill={wireColor} />
                  <line
                    x1={-20}
                    y1={0}
                    x2={isClosed ? 20 : 16}
                    y2={isClosed ? 0 : -20}
                    stroke={isClosed ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                </>
              );
          }
        };

        // Choose perpendicular label side leaning away from center of figure when obvious
        const labelOffsetDist = b.type === 'wire' ? 24 : 42;
        const labelX = mx + nx * labelOffsetDist;
        const labelY = my + ny * labelOffsetDist;

        return (
          <g key={b.id}>
            {b.type === 'wire' ? (
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={wireColor}
                strokeWidth={3}
                strokeLinecap="round"
              />
            ) : (
              <>
                <line
                  x1={x1}
                  y1={y1}
                  x2={leftEnd.x}
                  y2={leftEnd.y}
                  stroke={wireColor}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <line
                  x1={rightStart.x}
                  y1={rightStart.y}
                  x2={x2}
                  y2={y2}
                  stroke={wireColor}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Charge carrier flow dots */}
            {showChargeFlow &&
              isClosed &&
              Math.abs(curVal) > 1e-4 &&
              Array.from({length: dotCount}, (_, i) => {
                const sNorm = (((i / dotCount) + normalizedShift) % 1 + 1) % 1;
                const dist = sNorm * len;
                if (b.type !== 'wire' && Math.abs(dist - len / 2) < halfGap + 4) {
                  return null;
                }
                return (
                  <circle
                    key={`q-${b.id}-${i}`}
                    cx={x1 + ux * dist}
                    cy={y1 + uy * dist}
                    r={4.2}
                    fill={theme.colors.accent}
                  />
                );
              })}

            {/* Component schematic symbol */}
            {b.type !== 'wire' && (
              <g transform={`translate(${mx}, ${my}) rotate(${angleDeg})`}>
                {renderElementBody()}
              </g>
            )}

            {b.label && (
              <SvgLatex
                latex={b.label}
                x={labelX}
                y={labelY}
                fontSize={22}
                color={theme.colors.textPrimary}
                halo={halo}
              />
            )}

            {b.meterReading && (
              <text
                x={mx - nx * 36}
                y={my - ny * 36 + 5}
                textAnchor="middle"
                fill={theme.colors.accent}
                fontSize={16}
                fontWeight={600}
                fontFamily={theme.fonts.mono}
              >
                {b.meterReading}
              </text>
            )}
          </g>
        );
      })}

      {/* Node junction solder dots */}
      {showJunctions &&
        junctions.map((j, idx) => (
          <circle
            key={`j-${idx}`}
            cx={mapX(j.coord[0])}
            cy={mapY(j.coord[1])}
            r={5.5}
            fill={theme.colors.textPrimary}
          />
        ))}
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
