import React, {useContext} from 'react';
import {
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface MechInclinedPlaneRigProps {
  angleDeg: number;
  baseLength?: number;
  baseOrigin?: [number, number];
  /** Normalized position along the slope from bottom (0) to top (1) */
  massPosition?: number | ((t: number) => number);
  blockSize?: number;
  blockLabel?: string;
  showForceDiagram?: boolean;
  frictionCoeff?: number;
  pulleyAtTop?: boolean;
  hangingMassLabel?: string;
  tensionLabel?: string;
  angleLabel?: string;
  color?: string;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const renderVector = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 3.5,
  headSize = 12
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.45);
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

export const MechInclinedPlaneRig: React.FC<MechInclinedPlaneRigProps> = ({
  angleDeg,
  baseLength = 5.4,
  baseOrigin = [0, 0],
  massPosition = 0.56,
  blockSize = 58,
  blockLabel = 'm',
  showForceDiagram = true,
  frictionCoeff,
  pulleyAtTop = false,
  hangingMassLabel = 'm_2',
  tensionLabel = '\\vec{T}',
  angleLabel = '\\alpha',
  color,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 660,
  pixelsPerMeter = 105,
  ariaLabel = 'Inclined plane mechanics diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const hatchId = useSvgId('incline-hatch');

  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx
    ? stageCtx.toSvgX
    : (mx: number) => width * 0.16 + mx * effectivePpm;
  const toSvgY = stageCtx
    ? stageCtx.toSvgY
    : (my: number) => height * 0.8 - my * effectivePpm;

  const clampedDeg = Math.max(8, Math.min(72, angleDeg));
  const alpha = (clampedDeg * Math.PI) / 180;
  const basePx = baseLength * effectivePpm;
  const heightPx = basePx * Math.tan(alpha);
  const slopePx = basePx / Math.cos(alpha);

  const ax = toSvgX(baseOrigin[0]);
  const ay = toSvgY(baseOrigin[1]);
  const bx = ax + basePx;
  const by = ay;
  const cx = bx;
  const cy = by - heightPx;

  // Tangent up the slope (A -> C) and outward normal (up-left)
  const tx = Math.cos(alpha);
  const ty = -Math.sin(alpha);
  const nx = -Math.sin(alpha);
  const ny = -Math.cos(alpha);

  const localFrame = Math.max(0, frame - delayFrames);
  const t = (localFrame / fps) * timeScale;
  const forceProgress = (reducedMotion ? 1 : spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: {damping: 18, stiffness: 130},
  }));

  const sRaw = typeof massPosition === 'function' ? massPosition(t) : massPosition;
  const sRatio = Math.max(0.14, Math.min(0.84, sRaw));
  const sDist = sRatio * slopePx;

  const contactX = ax + tx * sDist;
  const contactY = ay + ty * sDist;
  const blockCx = contactX + nx * (blockSize / 2);
  const blockCy = contactY + ny * (blockSize / 2);

  const blockColor = color ?? theme.colors.accent;
  const pLen = 120 * forceProgress;
  const pxLen = pLen * Math.sin(alpha);
  const pyLen = pLen * Math.cos(alpha);

  // Vector tips from block center
  const pTip = {x: blockCx, y: blockCy + pLen};
  const pxTip = {x: blockCx - tx * pxLen, y: blockCy - ty * pxLen};
  const pyTip = {x: blockCx - nx * pyLen, y: blockCy - ny * pyLen};
  const nTip = {x: blockCx + nx * pyLen, y: blockCy + ny * pyLen};

  const mu = frictionCoeff ?? 0;
  const fmsLen = mu > 0 ? Math.min(pLen * 0.9, pyLen * mu * 1.45) : 0;
  const fmsTip = {x: blockCx + tx * fmsLen, y: blockCy + ty * fmsLen};

  // Pulley geometry at vertex C
  const pulleyR = 20;
  const pulleyCenter = {
    x: cx + nx * (pulleyR * 0.72) + tx * 8,
    y: cy + ny * (pulleyR * 0.72) + ty * 8,
  };
  const ropeSlopeAttach = {
    x: blockCx + tx * (blockSize / 2),
    y: blockCy + ty * (blockSize / 2),
  };
  const pulleySlopeRim = {
    x: pulleyCenter.x + nx * pulleyR,
    y: pulleyCenter.y + ny * pulleyR,
  };
  const pulleyRightRim = {
    x: pulleyCenter.x + pulleyR,
    y: pulleyCenter.y,
  };
  const hangDropPx = Math.max(85, heightPx * 0.42 + (0.6 - sRatio) * slopePx * 0.45);
  const hangSize = 46;
  const hangTopY = pulleyRightRim.y + hangDropPx;

  const angleArcR = Math.min(62, slopePx * 0.22);
  const arcEndX = ax + angleArcR * Math.cos(alpha);
  const arcEndY = ay - angleArcR * Math.sin(alpha);
  const midAlpha = alpha / 2;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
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
            strokeWidth={1.5}
            strokeOpacity={0.45}
          />
        </pattern>
      </defs>

      {/* Ground hatching */}
      <rect x={ax - 32} y={by} width={basePx + 110} height={12} fill={`url(#${hatchId})`} />
      <line
        x1={ax - 32}
        y1={by}
        x2={ax + basePx + 78}
        y2={by}
        stroke={theme.colors.textSecondary}
        strokeWidth={2.5}
      />

      {/* Wedge body */}
      <polygon
        points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
        fill={theme.colors.surfaceElevated}
        fillOpacity={0.85}
        stroke={theme.colors.textSecondary}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />

      {/* Right angle mark at B */}
      <polyline
        points={`${bx - 16},${by} ${bx - 16},${by - 16} ${bx},${by - 16}`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={1.8}
      />

      {/* Incline angle arc at A */}
      <path
        d={`M ${ax + angleArcR} ${ay} A ${angleArcR} ${angleArcR} 0 0 0 ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
        fill="none"
        stroke={theme.colors.accent}
        strokeWidth={2.2}
      />
      {angleLabel && (
        <SvgLatex
          latex={angleLabel}
          x={ax + (angleArcR + 22) * Math.cos(midAlpha)}
          y={ay - (angleArcR + 22) * Math.sin(midAlpha)}
          fontSize={22}
          color={theme.colors.accent}
          halo={halo}
        />
      )}

      {/* Optional top pulley + hanging mass */}
      {pulleyAtTop && (
        <g>
          {/* Bracket from C to pulley center */}
          <line
            x1={cx}
            y1={cy}
            x2={pulleyCenter.x}
            y2={pulleyCenter.y}
            stroke={theme.colors.textSecondary}
            strokeWidth={4}
            strokeLinecap="round"
          />
          {/* Rope */}
          <line
            x1={ropeSlopeAttach.x}
            y1={ropeSlopeAttach.y}
            x2={pulleySlopeRim.x}
            y2={pulleySlopeRim.y}
            stroke={theme.colors.textPrimary}
            strokeWidth={2.4}
          />
          <line
            x1={pulleyRightRim.x}
            y1={pulleyRightRim.y}
            x2={pulleyRightRim.x}
            y2={hangTopY}
            stroke={theme.colors.textPrimary}
            strokeWidth={2.4}
          />
          {/* Pulley wheel */}
          <circle
            cx={pulleyCenter.x}
            cy={pulleyCenter.y}
            r={pulleyR}
            fill={theme.colors.background}
            stroke={theme.colors.textSecondary}
            strokeWidth={3.5}
          />
          <circle cx={pulleyCenter.x} cy={pulleyCenter.y} r={4} fill={theme.colors.accent} />
          {/* Hanging mass */}
          <rect
            x={pulleyRightRim.x - hangSize / 2}
            y={hangTopY}
            width={hangSize}
            height={hangSize}
            rx={6}
            fill={theme.colors.tones.warning.ink}
          />
          {hangingMassLabel && (
            <SvgLatex
              latex={hangingMassLabel}
              x={pulleyRightRim.x}
              y={hangTopY + hangSize / 2}
              fontSize={21}
              color={theme.colors.textOnAccent}
              boxWidth={hangSize}
              boxHeight={hangSize}
            />
          )}
        </g>
      )}

      {/* Block on incline */}
      <g transform={`rotate(${-clampedDeg} ${blockCx} ${blockCy})`}>
        <rect
          x={blockCx - blockSize / 2}
          y={blockCy - blockSize / 2}
          width={blockSize}
          height={blockSize}
          rx={7}
          fill={blockColor}
        />
      </g>
      {blockLabel && (
        <SvgLatex
          latex={blockLabel}
          x={blockCx}
          y={blockCy}
          fontSize={23}
          color={theme.colors.textOnAccent}
          boxWidth={blockSize}
          boxHeight={blockSize}
        />
      )}

      {/* Force decomposition diagram */}
      {showForceDiagram && forceProgress > 0.05 && (
        <g opacity={forceProgress}>
          {/* Dashed decomposition rectangle from P to Px and Py */}
          <line
            x1={pTip.x}
            y1={pTip.y}
            x2={pxTip.x}
            y2={pxTip.y}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <line
            x1={pTip.x}
            y1={pTip.y}
            x2={pyTip.x}
            y2={pyTip.y}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeDasharray="6 5"
          />

          {/* Px and Py component arrows */}
          {renderVector(blockCx, blockCy, pxTip.x, pxTip.y, theme.colors.tones.warning.ink, 3.2, 11)}
          <SvgLatex
            latex="\vec{P}_x"
            x={pxTip.x - tx * 22 + nx * 16}
            y={pxTip.y - ty * 22 + ny * 16}
            fontSize={20}
            color={theme.colors.tones.warning.ink}
            halo={halo}
          />

          {renderVector(blockCx, blockCy, pyTip.x, pyTip.y, theme.colors.tones.warning.ink, 3.2, 11)}
          <SvgLatex
            latex="\vec{P}_y"
            x={pyTip.x - nx * 22 + tx * 20}
            y={pyTip.y - ny * 22 + ty * 20}
            fontSize={20}
            color={theme.colors.tones.warning.ink}
            halo={halo}
          />

          {/* Gravity P */}
          {renderVector(blockCx, blockCy, pTip.x, pTip.y, theme.colors.tones.danger.ink, 4.2, 13)}
          <SvgLatex
            latex="\vec{P}"
            x={pTip.x + 18}
            y={pTip.y + 8}
            fontSize={24}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />

          {/* Normal force N */}
          {renderVector(blockCx, blockCy, nTip.x, nTip.y, theme.colors.tones.success.ink, 4.2, 13)}
          <SvgLatex
            latex="\vec{N}"
            x={nTip.x + nx * 24 - 14}
            y={nTip.y + ny * 24}
            fontSize={24}
            color={theme.colors.tones.success.ink}
            halo={halo}
          />

          {/* Optional friction force Fms */}
          {mu > 0 && fmsLen > 8 && (
            <>
              {renderVector(blockCx, blockCy, fmsTip.x, fmsTip.y, theme.colors.series[1] ?? theme.colors.accent, 3.8, 12)}
              <SvgLatex
                latex="\vec{F}_{ms}"
                x={fmsTip.x + tx * 20 + nx * 18}
                y={fmsTip.y + ty * 20 + ny * 18}
                fontSize={21}
                color={theme.colors.series[1] ?? theme.colors.accent}
                halo={halo}
              />
            </>
          )}

          {/* Optional tension vector when pulley is enabled */}
          {pulleyAtTop && (
            <>
              {renderVector(
                blockCx,
                blockCy,
                blockCx + tx * (pLen * 0.72),
                blockCy + ty * (pLen * 0.72),
                theme.colors.accent,
                3.8,
                12
              )}
              <SvgLatex
                latex={tensionLabel}
                x={blockCx + tx * (pLen * 0.72) + nx * 20}
                y={blockCy + ty * (pLen * 0.72) + ny * 20}
                fontSize={22}
                color={theme.colors.accent}
                halo={halo}
              />
            </>
          )}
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
