import React, {useMemo} from 'react';
import {
  random} from 'remotion';
import {
  mapDomainToSvg,
  niceTickValues,
  Point2D,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface ChemReactionKineticsViewProps {
  reactantALabel?: string;
  reactantBLabel?: string;
  productLabel?: string;
  temperatureK?: number;
  compareTemperatureK?: number;
  activationEnergyKJ?: number;
  catalystActivationKJ?: number;
  particleCount?: number;
  showCollisionChamber?: boolean;
  showMaxwellBoltzmann?: boolean;
  seed?: string;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface SimParticle {
  id: number;
  kind: 'A' | 'B' | 'C';
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface CollisionSpark {
  x: number;
  y: number;
  t: number;
}

interface ChamberSnapshot {
  particles: Array<{id: number; kind: 'A' | 'B' | 'C'; x: number; y: number; radius: number}>;
  reactedCount: number;
}

const maxwellBoltzmannPdf = (E: number, tempK: number, thermalScale: number): number => {
  if (E <= 0) return 0;
  const kT = Math.max(2, (tempK / 300) * thermalScale);
  const norm = (2 / Math.sqrt(Math.PI)) * Math.pow(kT, -1.5);
  return norm * Math.sqrt(E) * Math.exp(-E / kT);
};

export const ChemReactionKineticsView: React.FC<ChemReactionKineticsViewProps> = ({
  reactantALabel = 'A',
  reactantBLabel = 'B',
  productLabel = 'C',
  temperatureK = 480,
  compareTemperatureK = 300,
  activationEnergyKJ = 50,
  catalystActivationKJ,
  particleCount = 12,
  showCollisionChamber = true,
  showMaxwellBoltzmann = true,
  seed = 'kinetics-v1',
  halo = true,
  delayFrames = 0,
  width = 1120,
  height = 640,
  ariaLabel = 'Reaction kinetics collision chamber and Maxwell-Boltzmann distribution',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const chamberClipId = useSvgId('chamber-clip');

  const t = Math.max(0, frame - delayFrames) / fps;
  const effectiveEa = catalystActivationKJ ?? activationEnergyKJ;

  // Layout
  const hasBoth = showCollisionChamber && showMaxwellBoltzmann;
  const chamberBox = {
    x: 42,
    y: 86,
    w: hasBoth ? 420 : width - 84,
    h: height - 168,
  };

  const plotLeft = showCollisionChamber ? 544 : 108;
  const plotRight = width - 52;
  const plotTop = 86;
  const plotBottom = height - 88;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  // Deterministic hard-sphere collision simulation over 0..8s at 30 steps/sec
  const simData = useMemo(() => {
    const dt = 1 / 30;
    const totalSteps = 240;
    const speedScale = Math.sqrt(Math.max(150, temperatureK) / 300) * 105;
    const margin = 20;
    const w = chamberBox.w;
    const h = chamberBox.h;
    const pairs = Math.max(4, Math.min(20, Math.round(particleCount)));

    const state: SimParticle[] = [];
    for (let i = 0; i < pairs * 2; i++) {
      const kind: 'A' | 'B' = i % 2 === 0 ? 'A' : 'B';
      const angle = random(`${seed}-ang-${i}`) * Math.PI * 2;
      const spdVar = 0.68 + random(`${seed}-spd-${i}`) * 0.72;
      const radius = kind === 'A' ? 11 : 10;
      const px = margin + random(`${seed}-px-${i}`) * (w - 2 * margin);
      const py = margin + random(`${seed}-py-${i}`) * (h - 2 * margin);
      state.push({
        id: i,
        kind,
        x: px,
        y: py,
        vx: Math.cos(angle) * speedScale * spdVar,
        vy: Math.sin(angle) * speedScale * spdVar,
        radius,
      });
    }

    // Threshold speed squared needed for an effective collision (scales with Ea)
    const effectiveThreshRatio = Math.max(0.15, (effectiveEa / 55) * 0.75);
    const refSpeed2 = Math.pow(105 * 1.45, 2) * effectiveThreshRatio;

    const snapshots: ChamberSnapshot[] = [];
    const sparks: CollisionSpark[] = [];
    let reactedCount = 0;

    for (let step = 0; step <= totalSteps; step++) {
      snapshots.push({
        particles: state.map((p) => ({
          id: p.id,
          kind: p.kind,
          x: p.x,
          y: p.y,
          radius: p.radius,
        })),
        reactedCount,
      });

      // Advance positions
      for (const p of state) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < p.radius + 4) {
          p.x = p.radius + 4;
          p.vx = Math.abs(p.vx);
        } else if (p.x > w - p.radius - 4) {
          p.x = w - p.radius - 4;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < p.radius + 4) {
          p.y = p.radius + 4;
          p.vy = Math.abs(p.vy);
        } else if (p.y > h - p.radius - 4) {
          p.y = h - p.radius - 4;
          p.vy = -Math.abs(p.vy);
        }
      }

      // Pairwise collision check
      for (let i = 0; i < state.length; i++) {
        for (let j = i + 1; j < state.length; j++) {
          const p1 = state[i];
          const p2 = state[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy);
          const minDist = p1.radius + p2.radius;

          if (dist > 0 && dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = 0.5 * (minDist - dist);
            p1.x -= nx * overlap;
            p1.y -= ny * overlap;
            p2.x += nx * overlap;
            p2.y += ny * overlap;

            const rvx = p2.vx - p1.vx;
            const rvy = p2.vy - p1.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              p1.vx += vn * nx;
              p1.vy += vn * ny;
              p2.vx -= vn * nx;
              p2.vy -= vn * ny;

              const isABPair =
                (p1.kind === 'A' && p2.kind === 'B') ||
                (p1.kind === 'B' && p2.kind === 'A');
              const relEnergy2 = rvx * rvx + rvy * rvy;
              if (isABPair && relEnergy2 >= refSpeed2 && step > 6) {
                p1.kind = 'C';
                p2.kind = 'C';
                p1.radius = 12;
                p2.radius = 12;
                reactedCount += 1;
                sparks.push({
                  x: 0.5 * (p1.x + p2.x),
                  y: 0.5 * (p1.y + p2.y),
                  t: step * dt,
                });
              }
            }
          }
        }
      }
    }

    return {snapshots, sparks, dt};
  }, [chamberBox.w, chamberBox.h, temperatureK, particleCount, effectiveEa, seed]);

  const snapIdx = Math.min(
    simData.snapshots.length - 1,
    Math.max(0, Math.round(t / simData.dt))
  );
  const currentSnap = simData.snapshots[snapIdx];
  const activeSparks = simData.sparks.filter(
    (sp) => t >= sp.t && t - sp.t <= 0.45
  );

  // Maxwell-Boltzmann curves
  const maxE = Math.max(100, activationEnergyKJ * 2.1);
  const thermalScale = Math.max(10, activationEnergyKJ * 0.42);
  const tLow = Math.min(compareTemperatureK, temperatureK);
  const tHigh = Math.max(compareTemperatureK, temperatureK);

  const mbData = useMemo(() => {
    const samples = 130;
    const ptsLow: Point2D[] = [];
    const ptsHigh: Point2D[] = [];
    let peakY = 0;

    for (let i = 0; i <= samples; i++) {
      const e = (maxE * i) / samples;
      const y1 = maxwellBoltzmannPdf(e, tLow, thermalScale);
      const y2 = maxwellBoltzmannPdf(e, tHigh, thermalScale);
      peakY = Math.max(peakY, y1, y2);
      ptsLow.push({x: e, y: y1});
      ptsHigh.push({x: e, y: y2});
    }

    const maxPlotY = Math.max(1e-4, peakY * 1.18);
    const toSvgX = (e: number) => mapDomainToSvg(e, [0, maxE], [plotLeft, plotRight]);
    const toSvgY = (f: number) => mapDomainToSvg(f, [0, maxPlotY], [plotBottom, plotTop]);

    const buildLine = (pts: Point2D[]) =>
      pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`)
        .join(' ');

    const buildTail = (pts: Point2D[], thresholdE: number) => {
      const filtered = pts.filter((p) => p.x >= thresholdE);
      if (filtered.length < 2) return '';
      const xStart = toSvgX(thresholdE);
      const yStart = toSvgY(maxwellBoltzmannPdf(thresholdE, pts === ptsLow ? tLow : tHigh, thermalScale));
      return [
        `M ${xStart.toFixed(1)} ${plotBottom}`,
        `L ${xStart.toFixed(1)} ${yStart.toFixed(1)}`,
        ...filtered.map((p) => `L ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`),
        `L ${toSvgX(filtered[filtered.length - 1].x).toFixed(1)} ${plotBottom}`,
        'Z',
      ].join(' ');
    };

    // Approximate tail fractions (%) by trapezoidal integration
    const integrateTail = (tempK: number, thresholdE: number) => {
      const n = 80;
      let area = 0;
      const step = (maxE * 2 - thresholdE) / n;
      for (let i = 0; i < n; i++) {
        const e1 = thresholdE + i * step;
        const e2 = thresholdE + (i + 1) * step;
        area +=
          0.5 *
          (maxwellBoltzmannPdf(e1, tempK, thermalScale) +
            maxwellBoltzmannPdf(e2, tempK, thermalScale)) *
          step;
      }
      return Math.min(99, Math.max(0.5, area * 100));
    };

    return {
      lineLow: buildLine(ptsLow),
      lineHigh: buildLine(ptsHigh),
      tailLow: buildTail(ptsLow, activationEnergyKJ),
      tailHigh: buildTail(ptsHigh, effectiveEa),
      fracLow: integrateTail(tLow, activationEnergyKJ),
      fracHigh: integrateTail(tHigh, effectiveEa),
      toSvgX,
      toSvgY,
      eTicks: niceTickValues([0, maxE], 5),
    };
  }, [maxE, thermalScale, tLow, tHigh, activationEnergyKJ, effectiveEa, plotLeft, plotRight, plotTop, plotBottom]);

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
      <defs>
        <clipPath id={chamberClipId}>
          <rect
            x={chamberBox.x}
            y={chamberBox.y}
            width={chamberBox.w}
            height={chamberBox.h}
            rx={14}
          />
        </clipPath>
      </defs>

      {/* Top equation & conditions bar */}
      <g transform="translate(42, 20)">
        <rect
          x={0}
          y={0}
          width={width - 84}
          height={44}
          rx={10}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />
        <SvgLatex
          latex={`${reactantALabel} + ${reactantBLabel} \\longrightarrow ${productLabel}\\qquad (T = ${temperatureK}\\text{ K},\\; E_a = ${activationEnergyKJ}\\text{ kJ/mol}${catalystActivationKJ !== undefined ? `,\\; E_a' = ${catalystActivationKJ}\\text{ kJ/mol}` : ''})`}
          x={(width - 84) / 2}
          y={22}
          fontSize={20}
          color={theme.colors.textPrimary}
          boxWidth={width - 120}
        />
      </g>

      {/* Left Panel: 2D Collision Chamber */}
      {showCollisionChamber && (
        <g>
          <rect
            x={chamberBox.x}
            y={chamberBox.y}
            width={chamberBox.w}
            height={chamberBox.h}
            rx={14}
            fill={theme.colors.surface}
            stroke={theme.colors.border}
            strokeWidth={2.2}
          />
          <g clipPath={`url(#${chamberClipId})`}>
            {currentSnap.particles.map((pt) => {
              const fill =
                pt.kind === 'A'
                  ? theme.colors.accent
                  : pt.kind === 'B'
                    ? theme.colors.tones.warning.ink
                    : theme.colors.tones.success.ink;
              const label =
                pt.kind === 'A'
                  ? reactantALabel
                  : pt.kind === 'B'
                    ? reactantBLabel
                    : productLabel;
              return (
                <g key={`p-${pt.id}`}>
                  <circle
                    cx={chamberBox.x + pt.x}
                    cy={chamberBox.y + pt.y}
                    r={pt.radius}
                    fill={fill}
                    stroke={theme.colors.background}
                    strokeWidth={1.6}
                  />
                  <text
                    x={chamberBox.x + pt.x}
                    y={chamberBox.y + pt.y + 4}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={600}
                    fill={theme.colors.textOnAccent}
                    fontFamily={theme.fonts.body}
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Effective collision sparks */}
            {activeSparks.map((sp, idx) => {
              const age = (t - sp.t) / 0.45;
              const r = 12 + age * 22;
              const op = Math.max(0, 1 - age);
              return (
                <g key={`sp-${idx}`} opacity={op}>
                  <circle
                    cx={chamberBox.x + sp.x}
                    cy={chamberBox.y + sp.y}
                    r={r}
                    fill="none"
                    stroke={theme.colors.tones.danger.ink}
                    strokeWidth={2.5}
                  />
                  <circle
                    cx={chamberBox.x + sp.x}
                    cy={chamberBox.y + sp.y}
                    r={r * 0.45}
                    fill={theme.colors.tones.warning.ink}
                    fillOpacity={0.55}
                  />
                </g>
              );
            })}
          </g>

          {/* Chamber Legend & Reaction Counter HUD */}
          <g transform={`translate(${chamberBox.x}, ${chamberBox.y + chamberBox.h + 16})`}>
            <rect
              x={0}
              y={0}
              width={chamberBox.w}
              height={46}
              rx={10}
              fill={theme.colors.surfaceOverlay}
              stroke={theme.colors.border}
              strokeWidth={1.4}
            />
            <circle cx={22} cy={23} r={7} fill={theme.colors.accent} />
            <text x={35} y={28} fontSize={14} fontWeight={600} fill={theme.colors.textPrimary}>
              {reactantALabel}
            </text>
            <circle cx={78} cy={23} r={7} fill={theme.colors.tones.warning.ink} />
            <text x={91} y={28} fontSize={14} fontWeight={600} fill={theme.colors.textPrimary}>
              {reactantBLabel}
            </text>
            <circle cx={134} cy={23} r={7.5} fill={theme.colors.tones.success.ink} />
            <text x={147} y={28} fontSize={14} fontWeight={600} fill={theme.colors.tones.success.ink}>
              {productLabel}
            </text>
            <text
              x={chamberBox.w - 16}
              y={28}
              textAnchor="end"
              fontSize={14}
              fontWeight={600}
              fill={theme.colors.textPrimary}
            >
              Va chạm hiệu quả: {currentSnap.reactedCount}
            </text>
          </g>
        </g>
      )}

      {/* Right Panel: Maxwell-Boltzmann Energy Distribution */}
      {showMaxwellBoltzmann && (
        <g>
          {/* Grid lines */}
          {mbData.eTicks.map((ev) => (
            <line
              key={`eg-${ev}`}
              x1={mbData.toSvgX(ev)}
              y1={plotTop}
              x2={mbData.toSvgX(ev)}
              y2={plotBottom}
              stroke={theme.colors.grid}
              strokeWidth={1.2}
            />
          ))}

          {/* Shaded reactive tail areas */}
          {mbData.tailHigh && (
            <path d={mbData.tailHigh} fill={theme.colors.tones.danger.ink} fillOpacity={0.28} />
          )}
          {mbData.tailLow && (
            <path d={mbData.tailLow} fill={theme.colors.accent} fillOpacity={0.32} />
          )}

          {/* Distribution curves */}
          <path
            d={mbData.lineLow}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
          {tHigh !== tLow && (
            <path
              d={mbData.lineHigh}
              fill="none"
              stroke={theme.colors.tones.danger.ink}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          )}

          {/* Activation energy barrier line Ea */}
          <line
            x1={mbData.toSvgX(activationEnergyKJ)}
            y1={plotTop + 10}
            x2={mbData.toSvgX(activationEnergyKJ)}
            y2={plotBottom}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={2.6}
            strokeDasharray="7 5"
          />
          <SvgLatex
            latex="E_a"
            x={mbData.toSvgX(activationEnergyKJ)}
            y={plotTop - 4}
            fontSize={20}
            color={theme.colors.tones.warning.ink}
            halo={halo}
          />

          {/* Catalyzed activation energy line Ea' */}
          {catalystActivationKJ !== undefined && (
            <g>
              <line
                x1={mbData.toSvgX(catalystActivationKJ)}
                y1={plotTop + 18}
                x2={mbData.toSvgX(catalystActivationKJ)}
                y2={plotBottom}
                stroke={theme.colors.tones.success.ink}
                strokeWidth={2.6}
                strokeDasharray="6 4"
              />
              <SvgLatex
                latex="E_a'"
                x={mbData.toSvgX(catalystActivationKJ)}
                y={plotTop + 6}
                fontSize={19}
                color={theme.colors.tones.success.ink}
                halo={halo}
              />
            </g>
          )}

          {/* Axes */}
          <line
            x1={plotLeft}
            y1={plotBottom}
            x2={plotRight + 14}
            y2={plotBottom}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />
          <polygon
            points={`${plotRight + 22},${plotBottom} ${plotRight + 9},${plotBottom - 5.5} ${plotRight + 9},${plotBottom + 5.5}`}
            fill={theme.colors.axis}
          />
          <line
            x1={plotLeft}
            y1={plotBottom}
            x2={plotLeft}
            y2={plotTop - 14}
            stroke={theme.colors.axis}
            strokeWidth={2.5}
          />
          <polygon
            points={`${plotLeft},${plotTop - 22} ${plotLeft - 5.5},${plotTop - 9} ${plotLeft + 5.5},${plotTop - 9}`}
            fill={theme.colors.axis}
          />

          {mbData.eTicks.map((ev) => (
            <g key={`et-${ev}`}>
              <line
                x1={mbData.toSvgX(ev)}
                y1={plotBottom}
                x2={mbData.toSvgX(ev)}
                y2={plotBottom + 6}
                stroke={theme.colors.axis}
                strokeWidth={2}
              />
              <SvgLatex
                latex={String(ev)}
                x={mbData.toSvgX(ev)}
                y={plotBottom + 23}
                fontSize={16}
                color={theme.colors.textSecondary}
              />
            </g>
          ))}

          <SvgLatex
            latex="E\,(\text{kJ/mol})"
            x={(plotLeft + plotRight) / 2}
            y={plotBottom + 52}
            fontSize={19}
            color={theme.colors.textPrimary}
          />
          <SvgLatex
            latex="f(E)"
            x={plotLeft - 14}
            y={plotTop - 16}
            fontSize={20}
            color={theme.colors.textPrimary}
            anchor="end"
          />

          {/* Legend & Effective Fraction Card */}
          <g transform={`translate(${plotRight - 266}, ${plotTop + 14})`}>
            <rect
              x={0}
              y={0}
              width={254}
              height={tHigh !== tLow ? 88 : 52}
              rx={10}
              fill={theme.colors.surfaceOverlay}
              stroke={theme.colors.border}
              strokeWidth={1.4}
            />
            <line x1={14} y1={24} x2={38} y2={24} stroke={theme.colors.accent} strokeWidth={3.2} />
            <SvgLatex
              latex={`T_1 = ${tLow}\\text{ K}\\;(${mbData.fracLow.toFixed(1)}\\% \\ge E_a)`}
              x={46}
              y={24}
              fontSize={15}
              color={theme.colors.textPrimary}
              anchor="start"
              boxWidth={200}
            />
            {tHigh !== tLow && (
              <>
                <line x1={14} y1={58} x2={38} y2={58} stroke={theme.colors.tones.danger.ink} strokeWidth={3.2} />
                <SvgLatex
                  latex={`T_2 = ${tHigh}\\text{ K}\\;(${mbData.fracHigh.toFixed(1)}\\% \\ge E_{\\text{eff}})`}
                  x={46}
                  y={58}
                  fontSize={15}
                  color={theme.colors.tones.danger.ink}
                  anchor="start"
                  boxWidth={200}
                />
              </>
            )}
          </g>
        </g>
      )}
    </svg>
  );
};
