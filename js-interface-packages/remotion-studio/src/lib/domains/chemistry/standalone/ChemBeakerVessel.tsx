import React, {useMemo} from 'react';
import {
  interpolate,
  interpolateColors,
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

export interface BeakerPrecipitateConfig {
  color: string;
  heightRatio?: number;
  label?: string;
}

export interface BeakerElectrodeStripConfig {
  label?: string;
  color?: string;
  coatingColor?: string;
}

export interface ChemBeakerVesselProps {
  fillLevel?: number;
  startColor?: string;
  endColor?: string;
  colorTransitionFrames?: [number, number];
  labelLatex?: string;
  /** Deterministic rising gas bubbles (e.g. H2, CO2) */
  effervescence?: boolean;
  bubbleColor?: string;
  seed?: string;
  /** Settling solid precipitate layer at beaker bottom */
  precipitate?: BeakerPrecipitateConfig;
  /** Dipped metal strip showing gradual surface coating/reaction */
  electrodeStrip?: BeakerElectrodeStripConfig;
  /** Alcohol burner flame underneath beaker */
  heating?: boolean;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const ChemBeakerVessel: React.FC<ChemBeakerVesselProps> = ({
  fillLevel = 0.65,
  startColor,
  endColor,
  colorTransitionFrames = [20, 65],
  labelLatex,
  effervescence = false,
  bubbleColor,
  seed = 'beaker',
  precipitate,
  electrodeStrip,
  heating = false,
  width = 360,
  height = 420,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedStartColor = startColor ?? theme.colors.accent;
  const resolvedEndColor = endColor ?? theme.colors.series[3] ?? theme.colors.accent;
  const resolvedBubbleColor = bubbleColor ?? theme.colors.textPrimary;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const clipId = useSvgId('beaker-clip');

  const t = frame / fps;
  const clampedFill = Math.min(0.92, Math.max(0.08, fillLevel));
  const liquidColor = interpolateColors(frame, colorTransitionFrames, [
    resolvedStartColor,
    resolvedEndColor,
  ]);

  const innerLeft = 72;
  const innerRight = 288;
  const innerTop = 74;
  const innerBottom = heating ? 308 : 340;
  const innerHeight = innerBottom - innerTop;
  const liquidTop = innerBottom - innerHeight * clampedFill;

  const bubbles = useMemo(() => {
    const out: Array<{xFrac: number; phase: number; speed: number; r: number}> = [];
    for (let i = 0; i < 16; i++) {
      out.push({
        xFrac: 0.1 + 0.8 * random(`${seed}-bx-${i}`),
        phase: random(`${seed}-bp-${i}`),
        speed: 0.35 + 0.45 * random(`${seed}-bs-${i}`),
        r: 3 + 4 * random(`${seed}-br-${i}`),
      });
    }
    return out;
  }, [seed]);

  const reactionProg = interpolate(frame, [10, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Laboratory beaker vessel"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <path
            d={`M ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} Z`}
          />
        </clipPath>
      </defs>

      {/* Liquid body + optional bubbles, precipitate, metal strip */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x={innerLeft}
          y={liquidTop}
          width={innerRight - innerLeft}
          height={innerBottom - liquidTop + 4}
          fill={liquidColor}
          opacity={0.78}
        />
        <ellipse
          cx={(innerLeft + innerRight) / 2}
          cy={liquidTop}
          rx={(innerRight - innerLeft) / 2}
          ry={8}
          fill={liquidColor}
        />

        {/* Dipped metal strip inside liquid */}
        {electrodeStrip && (
          <g>
            <line
              x1={innerLeft + 56}
              y1={innerTop - 10}
              x2={innerLeft + 114}
              y2={innerBottom - 20}
              stroke={electrodeStrip.color ?? theme.colors.textSecondary}
              strokeWidth={18}
              strokeLinecap="round"
            />
            {electrodeStrip.coatingColor && (
              <line
                x1={innerLeft + 86}
                y1={(liquidTop + innerBottom) / 2 - 14}
                x2={innerLeft + 114}
                y2={innerBottom - 20}
                stroke={electrodeStrip.coatingColor}
                strokeWidth={19}
                strokeLinecap="round"
                opacity={0.25 + 0.75 * reactionProg}
              />
            )}
          </g>
        )}

        {/* Deterministic rising effervescence bubbles */}
        {effervescence &&
          bubbles.map((b, idx) => {
            const travelSpan = Math.max(24, innerBottom - liquidTop - 12);
            const yProg = (b.phase + t * b.speed) % 1;
            const bx = innerLeft + b.xFrac * (innerRight - innerLeft);
            const by = innerBottom - 8 - yProg * travelSpan;
            return (
              <circle
                key={`bub-${idx}`}
                cx={bx}
                cy={by}
                r={b.r}
                fill={resolvedBubbleColor}
                fillOpacity={0.35}
                stroke={resolvedBubbleColor}
                strokeOpacity={0.7}
                strokeWidth={1.2}
              />
            );
          })}

        {/* Settling solid precipitate layer at bottom */}
        {precipitate && (
          <rect
            x={innerLeft}
            y={
              innerBottom -
              innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg
            }
            width={innerRight - innerLeft}
            height={innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg + 4}
            fill={precipitate.color}
            opacity={0.94}
          />
        )}
      </g>

      {/* Exposed top tip of dipped metal strip above liquid */}
      {electrodeStrip && (
        <g>
          <line
            x1={innerLeft + 48}
            y1={innerTop - 32}
            x2={innerLeft + 62}
            y2={innerTop + 10}
            stroke={electrodeStrip.color ?? theme.colors.textSecondary}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {electrodeStrip.label && (
            <SvgLatex
              latex={electrodeStrip.label}
              x={innerLeft + 34}
              y={innerTop - 44}
              fontSize={19}
              color={theme.colors.textPrimary}
              halo
            />
          )}
        </g>
      )}

      {/* Glass outline with pouring lip */}
      <path
        d={`M ${innerLeft - 14} ${innerTop - 12} L ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} L ${innerRight + 8} ${innerTop - 12}`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Volume graduation ticks */}
      {[0.25, 0.5, 0.75].map((ratio) => {
        const ty = innerBottom - innerHeight * ratio;
        return (
          <line
            key={`tick-${ratio}`}
            x1={innerLeft + 14}
            y1={ty}
            x2={innerLeft + 44}
            y2={ty}
            stroke={theme.colors.border}
            strokeWidth={2.5}
          />
        );
      })}

      {/* Optional alcohol burner flame underneath */}
      {heating && (
        <g transform={`translate(${(innerLeft + innerRight) / 2}, ${innerBottom + 18})`}>
          <path
            d={`M 0 ${-4 + Math.sin(t * 9) * 2} C 12 8, 10 24, 0 26 C -10 24, -12 8, 0 ${-4 + Math.sin(t * 9) * 2} Z`}
            fill={theme.colors.tones.warning.ink}
          />
          <path
            d="M 0 6 C 6 12, 5 22, 0 24 C -5 22, -6 12, 0 6 Z"
            fill={theme.colors.tones.danger.ink}
          />
          <rect x={-26} y={26} width={52} height={14} rx={5} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />
        </g>
      )}

      {precipitate?.label && (
        <SvgLatex
          latex={precipitate.label}
          x={innerRight + 16}
          y={innerBottom - 16}
          fontSize={18}
          color={theme.colors.textSecondary}
          anchor="start"
          halo
        />
      )}

      {labelLatex && (
        <SvgLatex
          latex={labelLatex}
          x={width / 2}
          y={height - 24}
          fontSize={23}
          color={theme.colors.textPrimary}
          anchor="center"
          boxWidth={width}
        />
      )}
    </svg>
  );
};
