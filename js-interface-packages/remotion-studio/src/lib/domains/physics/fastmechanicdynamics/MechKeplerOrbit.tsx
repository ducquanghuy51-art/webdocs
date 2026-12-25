import React, {useMemo} from 'react';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';

export interface MechKeplerOrbitProps {
  /** Orbital eccentricity e in [0.05, 0.78] */
  eccentricity?: number;
  /** Semi-major axis a in SVG pixels */
  semiMajorPx?: number;
  /** Period T in seconds */
  orbitalPeriodSec?: number;
  /** Highlight two equal-area swept sectors near perihelion and aphelion */
  showEqualAreaSectors?: boolean;
  /** Draw dynamic orbital velocity vector tangent to ellipse */
  showVelocity?: boolean;
  /** Draw empty second focus F2 */
  showSecondFocus?: boolean;
  sunLabel?: string;
  planetLabel?: string;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

/** Deterministic Newton-Raphson solver for Kepler's equation M = E - e*sin(E) */
const solveKepler = (meanAnomaly: number, e: number): number => {
  const twoPi = Math.PI * 2;
  let M = ((meanAnomaly % twoPi) + twoPi) % twoPi;
  if (M > Math.PI) M -= twoPi;

  let E = e > 0.65 ? (M >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5) : M + e * Math.sin(M);
  for (let i = 0; i < 6; i++) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    E -= f / Math.max(1e-5, fp);
  }
  return E;
};

export const MechKeplerOrbit: React.FC<MechKeplerOrbitProps> = ({
  eccentricity = 0.52,
  semiMajorPx = 265,
  orbitalPeriodSec = 6,
  showEqualAreaSectors = true,
  showVelocity = true,
  showSecondFocus = true,
  sunLabel = 'F_1',
  planetLabel = 'm',
  halo = true,
  delayFrames = 0,
  width = 960,
  height = 620,
  ariaLabel = 'Kepler elliptical orbit and equal-area law simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const sunGlowId = useSvgId('kepler-sun');

  const e = Math.max(0.05, Math.min(0.78, eccentricity));
  const a = Math.max(120, Math.min(width * 0.42, semiMajorPx));
  const b = a * Math.sqrt(1 - e * e);
  const c = a * e;
  const T = Math.max(1, orbitalPeriodSec);

  const cx = width * 0.5;
  const cy = height * 0.53;
  const sunX = cx - c;
  const sunY = cy;
  const f2X = cx + c;
  const f2Y = cy;

  const t = Math.max(0, frame - delayFrames) / fps;
  const M = ((Math.PI * 2) / T) * t;
  const E = solveKepler(M, e);

  const px = cx + a * Math.cos(E);
  const py = cy - b * Math.sin(E);

  // Derivative dr/dM normalized so velocity arrow is longest at perihelion and shortest at aphelion
  const denom = Math.max(0.15, 1 - e * Math.cos(E));
  const vxRaw = (-a * Math.sin(E)) / denom;
  const vyRaw = (-b * Math.cos(E)) / denom;
  const vNormScale = 0.34;
  const vxPx = vxRaw * vNormScale;
  const vyPx = vyRaw * vNormScale;
  const vTipX = px + vxPx;
  const vTipY = py + vyPx;
  const vAngle = Math.atan2(vyPx, vxPx);
  const vLen = Math.hypot(vxPx, vyPx);

  // Build two equal-time sectors (dM = 0.56 rad): around perihelion (M near 0) and aphelion (M near pi)
  const {periPath, aphPath, periMid, aphMid} = useMemo(() => {
    const buildSector = (mStart: number, mEnd: number) => {
      const steps = 22;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const mVal = mStart + ((mEnd - mStart) * i) / steps;
        const eVal = solveKepler(mVal, e);
        pts.push([cx + a * Math.cos(eVal), cy - b * Math.sin(eVal)]);
      }
      const d =
        `M ${sunX.toFixed(1)} ${sunY.toFixed(1)} ` +
        pts.map((pt) => `L ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' ') +
        ' Z';
      const midE = solveKepler((mStart + mEnd) / 2, e);
      const mx = sunX + 0.62 * (cx + a * Math.cos(midE) - sunX);
      const my = sunY + 0.62 * (cy - b * Math.sin(midE) - sunY);
      return {d, mid: [mx, my] as [number, number]};
    };

    const halfSpan = 0.28;
    const peri = buildSector(-halfSpan, halfSpan);
    const aph = buildSector(Math.PI - halfSpan, Math.PI + halfSpan);
    return {
      periPath: peri.d,
      aphPath: aph.d,
      periMid: peri.mid,
      aphMid: aph.mid,
    };
  }, [a, b, cx, cy, e, sunX, sunY]);

  const headSize = 11;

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
        <radialGradient id={sunGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={theme.colors.tones.warning.ink} stopOpacity={0.95} />
          <stop offset="55%" stopColor={theme.colors.tones.warning.ink} stopOpacity={0.35} />
          <stop offset="100%" stopColor={theme.colors.tones.warning.ink} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Major & minor reference axes */}
      <line
        x1={cx - a - 28}
        y1={cy}
        x2={cx + a + 28}
        y2={cy}
        stroke={theme.colors.borderSubtle}
        strokeWidth={1.6}
        strokeDasharray="6 6"
      />
      <line
        x1={cx}
        y1={cy - b - 24}
        x2={cx}
        y2={cy + b + 24}
        stroke={theme.colors.borderSubtle}
        strokeWidth={1.6}
        strokeDasharray="6 6"
      />

      {/* Equal-area swept sectors (Kepler II) */}
      {showEqualAreaSectors && (
        <g>
          <path
            d={periPath}
            fill={theme.colors.tones.success.ink}
            fillOpacity={0.22}
            stroke={theme.colors.tones.success.ink}
            strokeOpacity={0.65}
            strokeWidth={1.8}
          />
          <path
            d={aphPath}
            fill={theme.colors.accent}
            fillOpacity={0.2}
            stroke={theme.colors.accent}
            strokeOpacity={0.65}
            strokeWidth={1.8}
          />
          <SvgLatex
            latex="S_1"
            x={periMid[0]}
            y={periMid[1] - 14}
            fontSize={20}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />
          <SvgLatex
            latex="S_2"
            x={aphMid[0]}
            y={aphMid[1] - 14}
            fontSize={20}
            color={theme.colors.accent}
            halo={halo}
          />
        </g>
      )}

      {/* Elliptical trajectory */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={a}
        ry={b}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={2.5}
      />

      {/* Radius vector from F1 to planet */}
      <line
        x1={sunX}
        y1={sunY}
        x2={px}
        y2={py}
        stroke={theme.colors.tones.warning.ink}
        strokeWidth={2.2}
        strokeDasharray="5 5"
      />

      {/* Second focus F2 */}
      {showSecondFocus && (
        <g>
          <circle cx={f2X} cy={f2Y} r={4.5} fill={theme.colors.textSecondary} />
          <SvgLatex
            latex="F_2"
            x={f2X}
            y={f2Y + 24}
            fontSize={19}
            color={theme.colors.textSecondary}
            halo={halo}
          />
        </g>
      )}

      {/* Sun at Focus F1 */}
      <circle cx={sunX} cy={sunY} r={34} fill={`url(#${sunGlowId})`} />
      <circle
        cx={sunX}
        cy={sunY}
        r={14}
        fill={theme.colors.tones.warning.ink}
        stroke={theme.colors.background}
        strokeWidth={2}
      />
      <SvgLatex
        latex={sunLabel}
        x={sunX}
        y={sunY + 32}
        fontSize={21}
        color={theme.colors.tones.warning.ink}
        halo={halo}
      />

      {/* Orbital velocity vector */}
      {showVelocity && vLen > 6 && (
        <g>
          <line
            x1={px}
            y1={py}
            x2={vTipX}
            y2={vTipY}
            stroke={theme.colors.tones.danger.ink}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <polygon
            points={`${vTipX},${vTipY} ${vTipX - headSize * Math.cos(vAngle - Math.PI / 6)},${vTipY - headSize * Math.sin(vAngle - Math.PI / 6)} ${vTipX - headSize * Math.cos(vAngle + Math.PI / 6)},${vTipY - headSize * Math.sin(vAngle + Math.PI / 6)}`}
            fill={theme.colors.tones.danger.ink}
          />
          <SvgLatex
            latex="\vec{v}"
            x={vTipX + 20 * Math.cos(vAngle)}
            y={vTipY + 20 * Math.sin(vAngle)}
            fontSize={21}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />
        </g>
      )}

      {/* Orbiting planet */}
      <circle
        cx={px}
        cy={py}
        r={11}
        fill={theme.colors.accent}
        stroke={theme.colors.textPrimary}
        strokeWidth={2}
      />
      <SvgLatex
        latex={planetLabel}
        x={px + 18}
        y={py - 18}
        fontSize={20}
        color={theme.colors.accent}
        halo={halo}
      />

      {/* Kepler II formula HUD */}
      <g transform="translate(26, 20)">
        <rect
          x={0}
          y={0}
          width={335}
          height={64}
          rx={12}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.8}
        />
        <SvgLatex
          latex={`e = ${e.toFixed(2)},\\;\\; S_1 = S_2 \\; (\\Delta t_1 = \\Delta t_2)`}
          x={167}
          y={32}
          fontSize={20}
          color={theme.colors.textPrimary}
        />
      </g>
    </svg>
  );
};
