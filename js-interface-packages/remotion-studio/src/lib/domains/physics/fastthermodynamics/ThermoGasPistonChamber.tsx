import React, {useContext, useMemo} from 'react';
import {
  random} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface ThermoGasPistonChamberProps {
  /** Normalized volume ratio inside cylinder (0.28..1.0), static or function of time t */
  volumeAt?: number | ((t: number) => number);
  /** Gas temperature in Kelvin (e.g. 200..900 K), controls molecule speeds */
  temperatureAt?: number | ((t: number) => number);
  /** Optional custom pressure readout function or ideal-gas ratio p ~ T / V */
  pressureAt?: (t: number, volume: number, temp: number) => number;
  moleculeCount?: number;
  thermalWall?: 'conductive' | 'adiabatic';
  heatFlux?: 'heating' | 'cooling' | 'none';
  showGauges?: boolean;
  seed?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const pingPong = (val: number, span: number): number => {
  if (span <= 1e-6) return 0;
  const period = 2 * span;
  const mod = ((val % period) + period) % period;
  return mod <= span ? mod : period - mod;
};

export const ThermoGasPistonChamber: React.FC<ThermoGasPistonChamberProps> = ({
  volumeAt = (t) => 0.72 - 0.24 * Math.sin(1.3 * t),
  temperatureAt = 320,
  pressureAt,
  moleculeCount = 26,
  thermalWall = 'conductive',
  heatFlux = 'none',
  showGauges = true,
  seed = 'gas-chamber',
  x = 0,
  y = 0,
  width = 860,
  height = 620,
  delayFrames = 0,
  ariaLabel = 'Ideal gas cylinder and piston simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const hatchId = useSvgId('piston-hatch');

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const volRaw = typeof volumeAt === 'function' ? volumeAt(t) : volumeAt;
  const volume = Math.max(0.28, Math.min(1.0, volRaw));
  const tempRaw = typeof temperatureAt === 'function' ? temperatureAt(t) : temperatureAt;
  const tempK = Math.max(100, tempRaw);

  // Ideal gas baseline: at V = 0.72, T = 300 K -> p ≈ 1.00 atm
  const pressure = pressureAt
    ? pressureAt(t, volume, tempK)
    : (tempK / 300) * (0.72 / volume);

  const wallW = 14;
  const chamberInnerW = 290;
  const chamberMaxH = 340;
  const chamberLeft = showGauges ? width * 0.2 : (width - chamberInnerW) / 2;
  const chamberBottom = height * 0.78;
  const chamberTop = chamberBottom - chamberMaxH;

  const gasHeight = volume * chamberMaxH;
  const pistonBottomY = chamberBottom - gasHeight;
  const pistonThickness = 28;

  // Compute deterministic gas molecules using Remotion's seeded PRNG
  const molecules = useMemo(() => {
    const count = Math.max(4, Math.min(60, Math.round(moleculeCount)));
    const out: Array<{
      u0: number;
      v0: number;
      vx: number;
      vy: number;
      hot: boolean;
    }> = [];
    for (let i = 0; i < count; i++) {
      const ang = random(`${seed}-ang-${i}`) * Math.PI * 2;
      const spd = 0.75 + 0.55 * random(`${seed}-spd-${i}`);
      out.push({
        u0: random(`${seed}-u-${i}`),
        v0: random(`${seed}-v-${i}`),
        vx: Math.cos(ang) * spd * 150,
        vy: Math.sin(ang) * spd * 150,
        hot: random(`${seed}-hot-${i}`) > 0.5,
      });
    }
    return out;
  }, [moleculeCount, seed]);

  // Thermal speed boost proportional to sqrt(T / 300)
  const speedBoost = Math.sqrt(tempK / 300);
  const molR = 6.5;
  const usableW = Math.max(20, chamberInnerW - molR * 2 - 4);
  const usableH = Math.max(20, gasHeight - molR * 2 - 4);

  // Subtle thermal background tint from cool blue (< 280 K) to warm orange (> 450 K)
  const warmth = Math.max(0, Math.min(1, (tempK - 260) / 340));
  const gasTint = warmth > 0.55 ? theme.colors.tones.danger.ink : warmth > 0.3 ? theme.colors.tones.warning.ink : theme.colors.accent;

  const content = (
    <g transform={stageCtx ? `translate(${x}, ${y})` : undefined} style={stageCtx ? style : undefined}>
      <defs>
        <pattern
          id={hatchId}
          width={10}
          height={10}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={10}
            stroke={theme.colors.textSecondary}
            strokeWidth={1.6}
            strokeOpacity={0.5}
          />
        </pattern>
      </defs>

      {/* Gas interior volume */}
      <rect
        x={chamberLeft}
        y={pistonBottomY}
        width={chamberInnerW}
        height={gasHeight}
        fill={gasTint}
        fillOpacity={0.1 + 0.1 * warmth}
      />

      {/* Ideal gas molecules bouncing elastically inside current piston height */}
      {molecules.map((m, idx) => {
        const px = chamberLeft + molR + 2 + pingPong(m.u0 * usableW + m.vx * speedBoost * t, usableW);
        const py = pistonBottomY + molR + 2 + pingPong(m.v0 * usableH + m.vy * speedBoost * t, usableH);
        return (
          <circle
            key={`mol-${idx}`}
            cx={px}
            cy={py}
            r={molR}
            fill={m.hot ? theme.colors.tones.warning.ink : theme.colors.accent}
            fillOpacity={0.92}
          />
        );
      })}

      {/* Cylinder walls (left, right, bottom) */}
      {thermalWall === 'adiabatic' ? (
        <>
          <rect
            x={chamberLeft - wallW}
            y={chamberTop - 16}
            width={wallW}
            height={chamberMaxH + wallW + 16}
            fill={`url(#${hatchId})`}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.2}
          />
          <rect
            x={chamberLeft + chamberInnerW}
            y={chamberTop - 16}
            width={wallW}
            height={chamberMaxH + wallW + 16}
            fill={`url(#${hatchId})`}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.2}
          />
          <rect
            x={chamberLeft}
            y={chamberBottom}
            width={chamberInnerW}
            height={wallW}
            fill={`url(#${hatchId})`}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.2}
          />
        </>
      ) : (
        <polyline
          points={`${chamberLeft},${chamberTop - 16} ${chamberLeft},${chamberBottom} ${chamberLeft + chamberInnerW},${chamberBottom} ${chamberLeft + chamberInnerW},${chamberTop - 16}`}
          fill="none"
          stroke={theme.colors.textPrimary}
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}

      {/* Movable Piston head + stem */}
      <rect
        x={chamberLeft + 2}
        y={pistonBottomY - pistonThickness}
        width={chamberInnerW - 4}
        height={pistonThickness}
        rx={3}
        fill={theme.colors.surfaceElevated}
        stroke={theme.colors.textSecondary}
        strokeWidth={2.5}
      />
      <rect
        x={chamberLeft + chamberInnerW / 2 - 12}
        y={chamberTop - 68}
        width={24}
        height={Math.max(12, pistonBottomY - pistonThickness - (chamberTop - 68))}
        fill={theme.colors.textSecondary}
        fillOpacity={0.65}
        stroke={theme.colors.textSecondary}
        strokeWidth={2}
      />
      <rect
        x={chamberLeft + chamberInnerW / 2 - 42}
        y={chamberTop - 78}
        width={84}
        height={12}
        rx={4}
        fill={theme.colors.textSecondary}
      />

      {/* Heat flux indicator underneath cylinder */}
      {heatFlux !== 'none' && (
        <g>
          {[-45, 0, 45].map((dx, i) => {
            const hx = chamberLeft + chamberInnerW / 2 + dx;
            const yBase = chamberBottom + (thermalWall === 'adiabatic' ? wallW + 16 : 16);
            const isHeating = heatFlux === 'heating';
            const arrowColor = isHeating ? theme.colors.tones.danger.ink : theme.colors.accent;
            const y1 = isHeating ? yBase + 34 : yBase;
            const y2 = isHeating ? yBase : yBase + 34;
            return (
              <g key={`hf-${i}`}>
                <line
                  x1={hx}
                  y1={y1}
                  x2={hx}
                  y2={y2}
                  stroke={arrowColor}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <polygon
                  points={
                    isHeating
                      ? `${hx},${y2} ${hx - 6},${y2 + 9} ${hx + 6},${y2 + 9}`
                      : `${hx},${y2} ${hx - 6},${y2 - 9} ${hx + 6},${y2 - 9}`
                  }
                  fill={arrowColor}
                />
              </g>
            );
          })}
          <SvgLatex
            latex={heatFlux === 'heating' ? 'Q > 0' : 'Q < 0'}
            x={chamberLeft + chamberInnerW / 2}
            y={chamberBottom + 74}
            fontSize={21}
            color={heatFlux === 'heating' ? theme.colors.tones.danger.ink : theme.colors.accent}
          />
        </g>
      )}

      {/* Thermodynamic state gauge panel (p, V, T) */}
      {showGauges && (
        <g transform={`translate(${chamberLeft + chamberInnerW + 58}, ${chamberTop + 26})`}>
          <rect
            x={0}
            y={0}
            width={280}
            height={230}
            rx={14}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={2}
          />
          <text
            x={140}
            y={34}
            textAnchor="middle"
            fill={theme.colors.textSecondary}
            fontSize={18}
            fontWeight={600}
            fontFamily={theme.fonts.body}
          >
            Trạng thái khí lý tưởng
          </text>
          <line
            x1={22}
            y1={48}
            x2={258}
            y2={48}
            stroke={theme.colors.borderSubtle}
            strokeWidth={1.5}
          />

          <SvgLatex
            latex={`p = ${pressure.toFixed(2)}\\,\\text{atm}`}
            x={140}
            y={86}
            fontSize={23}
            color={theme.colors.tones.danger.ink}
          />
          <SvgLatex
            latex={`V = ${(volume * 10).toFixed(2)}\\,\\text{lít}`}
            x={140}
            y={136}
            fontSize={23}
            color={theme.colors.accent}
          />
          <SvgLatex
            latex={`T = ${Math.round(tempK)}\\,\\text{K}`}
            x={140}
            y={186}
            fontSize={23}
            color={theme.colors.tones.warning.ink}
          />
        </g>
      )}
    </g>
  );

  if (stageCtx) {
    return content;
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
      {content}
    </svg>
  );
};
