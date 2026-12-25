import React, {useContext, useMemo} from 'react';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface WaveInterference2DProps {
  sourceDistance?: number;
  wavelength?: number;
  frequency?: number;
  /** Phase difference deltaPhi = phi2 - phi1 in radians (default 0: in-phase sources) */
  phaseDiffRad?: number;
  maxRadius?: number;
  showHyperbolas?: boolean;
  showWavefronts?: boolean;
  probePoint?: [number, number];
  probeLabel?: string;
  sourceLabels?: [string, string];
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const WaveInterference2D: React.FC<WaveInterference2DProps> = ({
  sourceDistance = 4.4,
  wavelength = 1.0,
  frequency = 0.75,
  phaseDiffRad = 0,
  maxRadius = 4.8,
  showHyperbolas = true,
  showWavefronts = true,
  probePoint,
  probeLabel = 'M',
  sourceLabels = ['S_1', 'S_2'],
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 660,
  pixelsPerMeter = 86,
  ariaLabel = '2D two-source wave interference diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const clipId = useSvgId('interference-clip');

  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx: number) => width * 0.5 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my: number) => height * 0.52 - my * effectivePpm;

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const a = Math.max(0.2, sourceDistance / 2);
  const lambda = Math.max(0.15, wavelength);
  const omega = 2 * Math.PI * frequency;

  const s1x = -a;
  const s2x = a;

  const fieldW = stageCtx ? stageCtx.width : width;
  const fieldH = stageCtx ? stageCtx.height : height;

  // Build exact analytical hyperbolic interference loci (|d2 - d1| = const)
  const hyperbolas = useMemo(() => {
    if (!showHyperbolas) return {maxima: [] as string[], minima: [] as string[]};

    const phaseCycles = phaseDiffRad / (2 * Math.PI);
    const maxK = Math.floor(sourceDistance / lambda) + 1;
    const maxima: string[] = [];
    const minima: string[] = [];

    const buildBranch = (delta: number): string | null => {
      if (Math.abs(delta) >= sourceDistance - 0.04) return null;

      if (Math.abs(delta) < 1e-4) {
        const x0 = toSvgX(0);
        return `M ${x0.toFixed(2)} ${toSvgY(maxRadius).toFixed(2)} L ${x0.toFixed(2)} ${toSvgY(-maxRadius).toFixed(2)}`;
      }

      const ah = Math.abs(delta) / 2;
      const bh = Math.sqrt(Math.max(1e-6, a * a - ah * ah));
      const sign = delta < 0 ? -1 : 1; // d1 - d2 = delta -> closer to S1 if negative
      const uMax = Math.acosh(Math.max(1, (maxRadius + a) / ah));
      const steps = 42;
      const pts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const u = -uMax + (2 * uMax * i) / steps;
        const x = sign * ah * Math.cosh(u);
        const y = bh * Math.sinh(u);
        pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`);
      }
      return pts.join(' ');
    };

    for (let k = -maxK; k <= maxK; k++) {
      const maxPath = buildBranch((k + phaseCycles) * lambda);
      if (maxPath) maxima.push(maxPath);

      const minPath = buildBranch((k + 0.5 + phaseCycles) * lambda);
      if (minPath) minima.push(minPath);
    }

    return {maxima, minima};
  }, [showHyperbolas, phaseDiffRad, sourceDistance, lambda, a, maxRadius, toSvgX, toSvgY]);

  // Traveling concentric wavefronts from S1 and S2
  const ringCount = Math.ceil(maxRadius / lambda) + 1;
  const phaseFrac1 = (((omega * t) / (2 * Math.PI)) % 1 + 1) % 1;
  const phaseFrac2 = ((((omega * t + phaseDiffRad) / (2 * Math.PI)) % 1) + 1) % 1;

  const s1Svg = {x: toSvgX(s1x), y: toSvgY(0)};
  const s2Svg = {x: toSvgX(s2x), y: toSvgY(0)};
  const probeSvg = probePoint ? {x: toSvgX(probePoint[0]), y: toSvgY(probePoint[1])} : null;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      <defs>
        <clipPath id={clipId}>
          <rect x={16} y={16} width={fieldW - 32} height={fieldH - 32} rx={14} />
        </clipPath>
      </defs>

      <rect
        x={16}
        y={16}
        width={fieldW - 32}
        height={fieldH - 32}
        rx={14}
        fill={theme.colors.surface}
        fillOpacity={0.45}
        stroke={theme.colors.border}
        strokeWidth={2}
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Animated circular wavefronts */}
        {showWavefronts &&
          Array.from({length: ringCount}, (_, n) => {
            const r1 = (n + phaseFrac1) * lambda * effectivePpm;
            const r2 = (n + phaseFrac2) * lambda * effectivePpm;
            const rt1 = (n + ((phaseFrac1 + 0.5) % 1)) * lambda * effectivePpm;
            const rt2 = (n + ((phaseFrac2 + 0.5) % 1)) * lambda * effectivePpm;
            return (
              <g key={`wf-${n}`}>
                <circle
                  cx={s1Svg.x}
                  cy={s1Svg.y}
                  r={r1}
                  fill="none"
                  stroke={theme.colors.accent}
                  strokeOpacity={0.34}
                  strokeWidth={2}
                />
                <circle
                  cx={s2Svg.x}
                  cy={s2Svg.y}
                  r={r2}
                  fill="none"
                  stroke={theme.colors.accent}
                  strokeOpacity={0.34}
                  strokeWidth={2}
                />
                <circle
                  cx={s1Svg.x}
                  cy={s1Svg.y}
                  r={rt1}
                  fill="none"
                  stroke={theme.colors.textSecondary}
                  strokeOpacity={0.2}
                  strokeWidth={1.3}
                  strokeDasharray="4 5"
                />
                <circle
                  cx={s2Svg.x}
                  cy={s2Svg.y}
                  r={rt2}
                  fill="none"
                  stroke={theme.colors.textSecondary}
                  strokeOpacity={0.2}
                  strokeWidth={1.3}
                  strokeDasharray="4 5"
                />
              </g>
            );
          })}

        {/* Destructive minima hyperbolas */}
        {hyperbolas.minima.map((d, idx) => (
          <path
            key={`hyp-min-${idx}`}
            d={d}
            fill="none"
            stroke={theme.colors.tones.warning.ink}
            strokeOpacity={0.65}
            strokeWidth={2}
            strokeDasharray="7 6"
          />
        ))}

        {/* Constructive maxima hyperbolas */}
        {hyperbolas.maxima.map((d, idx) => (
          <path
            key={`hyp-max-${idx}`}
            d={d}
            fill="none"
            stroke={theme.colors.tones.danger.ink}
            strokeOpacity={0.85}
            strokeWidth={2.6}
          />
        ))}
      </g>

      {/* Segment S1 S2 */}
      <line
        x1={s1Svg.x}
        y1={s1Svg.y}
        x2={s2Svg.x}
        y2={s2Svg.y}
        stroke={theme.colors.textSecondary}
        strokeWidth={2.2}
      />

      {/* Optional observation probe M */}
      {probeSvg && (
        <g>
          <line
            x1={s1Svg.x}
            y1={s1Svg.y}
            x2={probeSvg.x}
            y2={probeSvg.y}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={2.5}
            strokeDasharray="6 4"
          />
          <line
            x1={s2Svg.x}
            y1={s2Svg.y}
            x2={probeSvg.x}
            y2={probeSvg.y}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={2.5}
            strokeDasharray="6 4"
          />
          <SvgLatex
            latex="d_1"
            x={(s1Svg.x + probeSvg.x) / 2 - 16}
            y={(s1Svg.y + probeSvg.y) / 2}
            fontSize={20}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />
          <SvgLatex
            latex="d_2"
            x={(s2Svg.x + probeSvg.x) / 2 + 16}
            y={(s2Svg.y + probeSvg.y) / 2}
            fontSize={20}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />
          <circle
            cx={probeSvg.x}
            cy={probeSvg.y}
            r={7}
            fill={theme.colors.tones.success.ink}
            stroke={theme.colors.background}
            strokeWidth={2}
          />
          <SvgLatex
            latex={probeLabel}
            x={probeSvg.x}
            y={probeSvg.y - 24}
            fontSize={22}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />
        </g>
      )}

      {/* Source S1 & S2 dots and labels */}
      <circle
        cx={s1Svg.x}
        cy={s1Svg.y}
        r={8}
        fill={theme.colors.accent}
        stroke={theme.colors.background}
        strokeWidth={2.5}
      />
      <SvgLatex
        latex={sourceLabels[0]}
        x={s1Svg.x - 12}
        y={s1Svg.y + 28}
        fontSize={22}
        color={theme.colors.textPrimary}
        halo={halo}
      />

      <circle
        cx={s2Svg.x}
        cy={s2Svg.y}
        r={8}
        fill={theme.colors.accent}
        stroke={theme.colors.background}
        strokeWidth={2.5}
      />
      <SvgLatex
        latex={sourceLabels[1]}
        x={s2Svg.x + 12}
        y={s2Svg.y + 28}
        fontSize={22}
        color={theme.colors.textPrimary}
        halo={halo}
      />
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
