import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface EmRlcPhasorProps {
  ur: number | ((t: number) => number);
  ul: number | ((t: number) => number);
  uc: number | ((t: number) => number);
  mode?: 'origin' | 'polygon';
  currentLabel?: string;
  urLabel?: string;
  ulLabel?: string;
  ucLabel?: string;
  uTotalLabel?: string;
  phaseLabel?: string;
  showResonanceBadge?: boolean;
  showProjections?: boolean;
  scalePxPerUnit?: number;
  origin?: [number, number];
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const drawRlcArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 3.8,
  headSize = 13
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.42);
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

export const EmRlcPhasor: React.FC<EmRlcPhasorProps> = ({
  ur,
  ul,
  uc,
  mode = 'origin',
  currentLabel = '\\vec{I}',
  urLabel = '\\vec{U}_R',
  ulLabel = '\\vec{U}_L',
  ucLabel = '\\vec{U}_C',
  uTotalLabel = '\\vec{U}',
  phaseLabel = '\\varphi',
  showResonanceBadge = true,
  showProjections = true,
  scalePxPerUnit = 2.4,
  origin,
  halo = true,
  delayFrames = 0,
  width = 860,
  height = 600,
  ariaLabel = 'AC RLC phasor diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const evalVal = (v: number | ((tau: number) => number)) =>
    Math.max(0, typeof v === 'function' ? v(t) : v);

  const urVal = evalVal(ur);
  const ulVal = evalVal(ul);
  const ucVal = evalVal(uc);
  const ulcVal = ulVal - ucVal;
  const uTotal = Math.hypot(urVal, ulcVal);

  const ox = origin ? origin[0] : stageCtx ? stageCtx.origin[0] : width * 0.24;
  const oy = origin ? origin[1] : stageCtx ? stageCtx.origin[1] : height * 0.52;

  const urPx = urVal * scalePxPerUnit;
  const ulPx = ulVal * scalePxPerUnit;
  const ucPx = ucVal * scalePxPerUnit;
  const ulcPx = ulcVal * scalePxPerUnit; // positive means upward in SVG (-y)

  const resEndX = ox + urPx;
  const resEndY = oy - ulcPx;
  const iAxisEndX = ox + Math.max(urPx + 95, 220);

  const isResonance = showResonanceBadge && Math.abs(ulcVal) <= Math.max(2, uTotal * 0.03);
  const phiRad = Math.atan2(ulcPx, Math.max(1e-4, urPx)); // positive = inductive (upward)

  // Phase angle arc
  const arcR = Math.min(72, Math.max(28, urPx * 0.42));
  const arcEndX = ox + arcR * Math.cos(phiRad);
  const arcEndY = oy - arcR * Math.sin(phiRad);
  const sweepFlag = phiRad >= 0 ? 0 : 1;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {/* Horizontal current reference axis I */}
      <line
        x1={ox - 36}
        y1={oy}
        x2={iAxisEndX}
        y2={oy}
        stroke={theme.colors.axis}
        strokeWidth={2.2}
        strokeDasharray="6 5"
      />
      {drawRlcArrow(ox, oy, ox + Math.max(urPx * 0.52, 84), oy, theme.colors.textSecondary, 3.2, 11)}
      <SvgLatex
        latex={currentLabel}
        x={iAxisEndX + 18}
        y={oy}
        fontSize={24}
        color={theme.colors.textSecondary}
        halo={halo}
      />

      {/* Vertical quadrature axis */}
      <line
        x1={ox}
        y1={oy + Math.max(ucPx + 50, 140)}
        x2={ox}
        y2={oy - Math.max(ulPx + 50, 140)}
        stroke={theme.colors.grid}
        strokeWidth={1.8}
        strokeDasharray="5 5"
      />

      {mode === 'origin' ? (
        <>
          {/* UR along +x */}
          {drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.tones.success.ink, 4.2)}
          <SvgLatex
            latex={urLabel}
            x={ox + urPx * 0.56}
            y={oy + 26}
            fontSize={22}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />

          {/* UL straight up */}
          {drawRlcArrow(ox, oy, ox, oy - ulPx, theme.colors.accent, 4)}
          <SvgLatex
            latex={ulLabel}
            x={ox - 32}
            y={oy - ulPx * 0.65}
            fontSize={22}
            color={theme.colors.accent}
            halo={halo}
          />

          {/* UC straight down */}
          {drawRlcArrow(ox, oy, ox, oy + ucPx, theme.colors.tones.warning.ink, 4)}
          <SvgLatex
            latex={ucLabel}
            x={ox - 32}
            y={oy + ucPx * 0.65}
            fontSize={22}
            color={theme.colors.tones.warning.ink}
            halo={halo}
          />

          {/* Net U_LC if noticeably non-zero */}
          {Math.abs(ulcPx) > 8 && (
            <>
              {drawRlcArrow(ox, oy, ox, oy - ulcPx, theme.colors.series[1] ?? theme.colors.accent, 3.4, 11)}
              <SvgLatex
                latex="\vec{U}_{LC}"
                x={ox - 40}
                y={oy - ulcPx * 0.5}
                fontSize={19}
                color={theme.colors.series[1] ?? theme.colors.accent}
                halo={halo}
              />
            </>
          )}

          {/* Dashed rectangle projections for resultant U */}
          {showProjections && Math.abs(ulcPx) > 4 && (
            <>
              <line
                x1={ox + urPx}
                y1={oy}
                x2={resEndX}
                y2={resEndY}
                stroke={theme.colors.textSecondary}
                strokeWidth={2}
                strokeDasharray="6 5"
              />
              <line
                x1={ox}
                y1={oy - ulcPx}
                x2={resEndX}
                y2={resEndY}
                stroke={theme.colors.textSecondary}
                strokeWidth={2}
                strokeDasharray="6 5"
              />
            </>
          )}
        </>
      ) : (
        <>
          {/* Polygon tip-to-tail mode: UR -> UL -> UC */}
          {drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.tones.success.ink, 4.2)}
          <SvgLatex
            latex={urLabel}
            x={ox + urPx * 0.5}
            y={oy + 26}
            fontSize={22}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />

          {drawRlcArrow(ox + urPx, oy, ox + urPx, oy - ulPx, theme.colors.accent, 4)}
          <SvgLatex
            latex={ulLabel}
            x={ox + urPx - 34}
            y={oy - ulPx * 0.55}
            fontSize={22}
            color={theme.colors.accent}
            halo={halo}
          />

          {/* Slight horizontal offset (+8px) for downward UC so it stays distinct from UL */}
          {drawRlcArrow(ox + urPx + 8, oy - ulPx, ox + urPx + 8, resEndY, theme.colors.tones.warning.ink, 4)}
          <SvgLatex
            latex={ucLabel}
            x={ox + urPx + 42}
            y={(oy - ulPx + resEndY) / 2}
            fontSize={22}
            color={theme.colors.tones.warning.ink}
            halo={halo}
          />
        </>
      )}

      {/* Phase angle arc phi between I and U */}
      {Math.abs(phiRad) > 0.04 && (
        <g>
          <path
            d={`M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
            fill="none"
            stroke={theme.colors.tones.danger.ink}
            strokeWidth={2.2}
          />
          <SvgLatex
            latex={phaseLabel}
            x={ox + (arcR + 22) * Math.cos(phiRad / 2)}
            y={oy - (arcR + 22) * Math.sin(phiRad / 2)}
            fontSize={21}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />
        </g>
      )}

      {/* Resultant voltage vector U */}
      {drawRlcArrow(ox, oy, resEndX, resEndY, theme.colors.tones.danger.ink, 4.8, 15)}
      <SvgLatex
        latex={uTotalLabel}
        x={(ox + resEndX) / 2 - Math.sin(phiRad) * 28}
        y={(oy + resEndY) / 2 - Math.cos(phiRad) * 24}
        fontSize={25}
        color={theme.colors.tones.danger.ink}
        halo={halo}
      />

      {/* Origin dot */}
      <circle
        cx={ox}
        cy={oy}
        r={5}
        fill={theme.colors.background}
        stroke={theme.colors.textPrimary}
        strokeWidth={2.5}
      />

      {/* Resonance highlight badge */}
      {isResonance && (
        <g transform={`translate(${ox + urPx + 30}, ${oy - 44})`}>
          <rect
            x={0}
            y={0}
            width={205}
            height={38}
            rx={8}
            fill={theme.colors.tones.success.ink}
            fillOpacity={0.18}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={1.8}
          />
          <text
            x={102}
            y={24}
            textAnchor="middle"
            fill={theme.colors.tones.success.ink}
            fontSize={15}
            fontWeight={600}
            fontFamily={theme.fonts.body}
          >
            Cộng hưởng (φ = 0)
          </text>
        </g>
      )}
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
