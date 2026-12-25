import React, {useMemo} from 'react';
import {
  random} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface QuantumNuclearDecayViewProps {
  rows?: number;
  cols?: number;
  /** Half-life T in seconds */
  halfLifeSec?: number;
  seed?: string;
  parentLabel?: string;
  daughterLabel?: string;
  showCurve?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const QuantumNuclearDecayView: React.FC<QuantumNuclearDecayViewProps> = ({
  rows = 8,
  cols = 12,
  halfLifeSec = 2.2,
  seed = 'nuclear-decay',
  parentLabel = '\\text{Mẹ } (N)',
  daughterLabel = '\\text{Con } (N_c)',
  showCurve = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = 'Radioactive nuclear decay lattice and exponential curve',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const safeRows = Math.max(2, Math.min(14, Math.round(rows)));
  const safeCols = Math.max(2, Math.min(18, Math.round(cols)));
  const N0 = safeRows * safeCols;
  const T = Math.max(0.4, halfLifeSec);

  const t = Math.max(0, frame - delayFrames) / fps;

  // Assign deterministic decay instants following exponential distribution N0 * 2^(-t/T)
  const decayTimes = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < N0; i++) {
      const u = 0.015 + 0.98 * random(`${seed}-decay-${i}`);
      arr.push(-T * Math.log2(u));
    }
    return arr;
  }, [N0, T, seed]);

  let remainingCount = 0;
  for (let i = 0; i < N0; i++) {
    if (t < decayTimes[i]) remainingCount++;
  }
  const decayedCount = N0 - remainingCount;
  const theoreticalRemaining = N0 * Math.pow(2, -t / T);

  // Left lattice panel geometry
  const gridLeft = 58;
  const gridTop = 106;
  const gridW = showCurve ? 430 : width - 120;
  const gridH = 380;
  const cellW = gridW / safeCols;
  const cellH = gridH / safeRows;
  const nucR = Math.max(6, Math.min(15, Math.min(cellW, cellH) * 0.34));

  // Right exponential decay plot geometry
  const plotLeft = 575;
  const plotTop = 108;
  const plotW = width - plotLeft - 52;
  const plotH = 372;
  const maxRatio = 3.2; // t up to 3.2 * T
  const ratioNow = Math.min(maxRatio, t / T);

  const curvePts: string[] = [];
  const fillPts: string[] = [];
  const curveSteps = 64;
  for (let i = 0; i <= curveSteps; i++) {
    const tr = (maxRatio * i) / curveSteps;
    const nFrac = Math.pow(2, -tr);
    const x = plotLeft + (tr / maxRatio) * plotW;
    const y = plotTop + (1 - nFrac) * plotH;
    curvePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (tr <= ratioNow) {
      fillPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }

  const curPlotX = plotLeft + (ratioNow / maxRatio) * plotW;
  const curTheoryY = plotTop + (1 - Math.pow(2, -ratioNow)) * plotH;
  const curSampleY = plotTop + (1 - remainingCount / N0) * plotH;

  if (fillPts.length === 0) {
    fillPts.push(`${plotLeft.toFixed(1)},${plotTop.toFixed(1)}`);
  }
  const areaPath =
    `M ${plotLeft.toFixed(1)} ${(plotTop + plotH).toFixed(1)} ` +
    `L ${fillPts.map((p) => p.replace(',', ' ')).join(' L ')} ` +
    `L ${curPlotX.toFixed(1)} ${curTheoryY.toFixed(1)} ` +
    `L ${curPlotX.toFixed(1)} ${(plotTop + plotH).toFixed(1)} Z`;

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
      {/* Top HUD Readout */}
      <g transform="translate(52, 22)">
        <rect
          x={0}
          y={0}
          width={width - 104}
          height={58}
          rx={12}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.8}
        />
        <SvgLatex
          latex={`t = ${t.toFixed(2)}\\,\\text{s} = ${(t / T).toFixed(2)}T`}
          x={145}
          y={29}
          fontSize={21}
          color={theme.colors.textPrimary}
        />
        <SvgLatex
          latex={`${parentLabel}:\\; ${remainingCount}/${N0}`}
          x={(width - 104) * 0.5}
          y={29}
          fontSize={21}
          color={theme.colors.accent}
        />
        <SvgLatex
          latex={`${daughterLabel}:\\; ${decayedCount}`}
          x={width - 255}
          y={29}
          fontSize={21}
          color={theme.colors.tones.warning.ink}
        />
      </g>

      {/* Lattice container */}
      <rect
        x={gridLeft - 14}
        y={gridTop - 12}
        width={gridW + 28}
        height={gridH + 24}
        rx={14}
        fill={theme.colors.surfaceElevated}
        fillOpacity={0.55}
        stroke={theme.colors.borderSubtle}
        strokeWidth={1.8}
      />

      {decayTimes.map((tDec, idx) => {
        const r = Math.floor(idx / safeCols);
        const c = idx % safeCols;
        const cx = gridLeft + (c + 0.5) * cellW;
        const cy = gridTop + (r + 0.5) * cellH;
        const decayed = t >= tDec;
        const justDecayed = decayed && t - tDec < 0.25;
        return (
          <g key={`nuc-${idx}`}>
            {justDecayed && (
              <circle
                cx={cx}
                cy={cy}
                r={nucR + 6}
                fill="none"
                stroke={theme.colors.tones.warning.ink}
                strokeWidth={2.2}
                strokeOpacity={Math.max(0, 1 - (t - tDec) / 0.25)}
              />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={nucR}
              fill={decayed ? theme.colors.tones.warning.ink : theme.colors.accent}
              fillOpacity={decayed ? 0.85 : 0.95}
              stroke={theme.colors.background}
              strokeWidth={1.5}
            />
          </g>
        );
      })}

      {/* Legend below lattice */}
      <g transform={`translate(${gridLeft + 10}, ${gridTop + gridH + 46})`}>
        <circle cx={12} cy={0} r={9} fill={theme.colors.accent} />
        <SvgLatex
          latex={parentLabel}
          x={90}
          y={0}
          fontSize={19}
          color={theme.colors.accent}
          halo={halo}
        />
        <circle cx={230} cy={0} r={9} fill={theme.colors.tones.warning.ink} />
        <SvgLatex
          latex={daughterLabel}
          x={312}
          y={0}
          fontSize={19}
          color={theme.colors.tones.warning.ink}
          halo={halo}
        />
      </g>

      {/* Exponential N(t) = N0 * 2^(-t/T) curve */}
      {showCurve && (
        <g>
          {/* Half-life reference grid */}
          {[1, 2, 3].map((k) => {
            const gx = plotLeft + (k / maxRatio) * plotW;
            const gy = plotTop + (1 - Math.pow(2, -k)) * plotH;
            return (
              <g key={`hl-${k}`}>
                <line
                  x1={gx}
                  y1={plotTop}
                  x2={gx}
                  y2={plotTop + plotH}
                  stroke={theme.colors.borderSubtle}
                  strokeWidth={1.4}
                  strokeDasharray="5 5"
                />
                <line
                  x1={plotLeft}
                  y1={gy}
                  x2={gx}
                  y2={gy}
                  stroke={theme.colors.borderSubtle}
                  strokeWidth={1.4}
                  strokeDasharray="5 5"
                />
                <SvgLatex
                  latex={k === 1 ? 'T' : `${k}T`}
                  x={gx}
                  y={plotTop + plotH + 26}
                  fontSize={18}
                  color={theme.colors.textSecondary}
                  halo={halo}
                />
                <SvgLatex
                  latex={`\\frac{N_0}{${Math.pow(2, k)}}`}
                  x={plotLeft - 32}
                  y={gy}
                  fontSize={17}
                  color={theme.colors.textSecondary}
                  halo={halo}
                />
              </g>
            );
          })}

          {/* Shaded area under curve up to current t */}
          <path d={areaPath} fill={theme.colors.accent} fillOpacity={0.14} />

          {/* Axes */}
          <line
            x1={plotLeft}
            y1={plotTop + plotH}
            x2={plotLeft + plotW + 18}
            y2={plotTop + plotH}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />
          <line
            x1={plotLeft}
            y1={plotTop + plotH}
            x2={plotLeft}
            y2={plotTop - 22}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />

          <SvgLatex
            latex="N_0"
            x={plotLeft - 28}
            y={plotTop}
            fontSize={19}
            color={theme.colors.textPrimary}
            halo={halo}
          />
          <SvgLatex
            latex="t"
            x={plotLeft + plotW + 24}
            y={plotTop + plotH + 4}
            fontSize={20}
            color={theme.colors.textPrimary}
            halo={halo}
          />

          {/* Theoretical curve */}
          <polyline
            points={curvePts.join(' ')}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.4}
            strokeLinecap="round"
          />

          {/* Current time guide & markers */}
          <line
            x1={curPlotX}
            y1={plotTop}
            x2={curPlotX}
            y2={plotTop + plotH}
            stroke={theme.colors.tones.danger.ink}
            strokeWidth={1.8}
            strokeDasharray="4 4"
          />
          <circle
            cx={curPlotX}
            cy={curTheoryY}
            r={7}
            fill={theme.colors.accent}
            stroke={theme.colors.textPrimary}
            strokeWidth={2}
          />
          <circle
            cx={curPlotX}
            cy={curSampleY}
            r={5.5}
            fill={theme.colors.tones.success.ink}
            stroke={theme.colors.background}
            strokeWidth={1.5}
          />

          <SvgLatex
            latex={`N(t)=N_0\\,2^{-t/T}\\approx ${theoreticalRemaining.toFixed(1)}`}
            x={plotLeft + plotW * 0.58}
            y={plotTop + 26}
            fontSize={20}
            color={theme.colors.accent}
            halo={halo}
          />
        </g>
      )}
    </svg>
  );
};
