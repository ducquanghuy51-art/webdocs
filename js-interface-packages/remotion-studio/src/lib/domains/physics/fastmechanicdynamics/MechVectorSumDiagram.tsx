import React, {useContext} from 'react';
import {
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface VectorSumItem {
  id?: string;
  fx: number;
  fy: number;
  label?: string;
  color?: string;
}

export interface MechVectorSumDiagramProps {
  origin?: [number, number];
  vectors: VectorSumItem[];
  resultantLabel?: string;
  resultantColor?: string;
  mode?: 'parallelogram' | 'polygon';
  scale?: number;
  showComponents?: boolean;
  showResultant?: boolean;
  halo?: boolean;
  delayFrames?: number;
  staggerFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const drawArrowSegment = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth: number,
  headSize = 14
) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) {
    return null;
  }
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const actualHead = Math.min(headSize, len * 0.45);
  const tipLeftX = x2 - actualHead * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - actualHead * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - actualHead * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - actualHead * Math.sin(angle + Math.PI / 6);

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
        points={`${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
        fill={color}
      />
    </>
  );
};

export const MechVectorSumDiagram: React.FC<MechVectorSumDiagramProps> = ({
  origin = [0, 0],
  vectors,
  resultantLabel = '\\vec{F}_{hl}',
  resultantColor,
  mode = 'parallelogram',
  scale = 1,
  showComponents = false,
  showResultant = true,
  halo = true,
  delayFrames = 0,
  staggerFrames = 14,
  width = 860,
  height = 580,
  pixelsPerMeter = 80,
  ariaLabel = 'Force vector addition diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const toSvgX = stageCtx
    ? stageCtx.toSvgX
    : (mx: number) => width * 0.28 + mx * effectivePpm;
  const toSvgY = stageCtx
    ? stageCtx.toSvgY
    : (my: number) => height * 0.66 - my * effectivePpm;

  const ox = toSvgX(origin[0]);
  const oy = toSvgY(origin[1]);

  const defaultPalette = [
    theme.colors.accent,
    theme.colors.tones.warning.ink,
    theme.colors.tones.success.ink,
    theme.colors.series[1] ?? theme.colors.tones.danger.ink,
  ];
  const resolvedResultantColor = resultantColor ?? theme.colors.tones.danger.ink;

  const totalFx = vectors.reduce((acc, v) => acc + v.fx, 0);
  const totalFy = vectors.reduce((acc, v) => acc + v.fy, 0);
  const resEndX = toSvgX(origin[0] + totalFx * scale);
  const resEndY = toSvgY(origin[1] + totalFy * scale);

  const guideDelay = delayFrames + vectors.length * staggerFrames;
  const guideProgress = (reducedMotion ? 1 : spring({
    frame: Math.max(0, frame - guideDelay),
    fps,
    config: {damping: 20, stiffness: 120},
  }));
  const resultantProgress = (reducedMotion ? 1 : spring({
    frame: Math.max(0, frame - (guideDelay + 10)),
    fps,
    config: {damping: 17, stiffness: 130},
  }));

  // Precompute polygon chain points in meters
  let accX = origin[0];
  let accY = origin[1];
  const polygonSteps = vectors.map((vec) => {
    const start: [number, number] = [accX, accY];
    accX += vec.fx * scale;
    accY += vec.fy * scale;
    const end: [number, number] = [accX, accY];
    return {start, end};
  });

  const resDx = resEndX - ox;
  const resDy = resEndY - oy;
  const resCurX = ox + resDx * resultantProgress;
  const resCurY = oy + resDy * resultantProgress;
  const resAngle = Math.atan2(resDy, resDx);

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {/* Optional dashed projections of resultant onto axes */}
      {showComponents && resultantProgress > 0.05 && (
        <g opacity={resultantProgress * 0.85}>
          <line
            x1={ox}
            y1={oy}
            x2={resCurX}
            y2={oy}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
          <line
            x1={resCurX}
            y1={oy}
            x2={resCurX}
            y2={resCurY}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeDasharray="6 5"
          />
        </g>
      )}

      {/* Parallelogram construction guide lines */}
      {mode === 'parallelogram' && vectors.length >= 2 && guideProgress > 0.02 && (
        <g opacity={guideProgress * 0.85}>
          {vectors.map((vec, idx) => {
            const tipX = toSvgX(origin[0] + vec.fx * scale);
            const tipY = toSvgY(origin[1] + vec.fy * scale);
            const gx2 = tipX + (resEndX - tipX) * guideProgress;
            const gy2 = tipY + (resEndY - tipY) * guideProgress;
            return (
              <line
                key={`guide-${vec.id ?? idx}`}
                x1={tipX}
                y1={tipY}
                x2={gx2}
                y2={gy2}
                stroke={theme.colors.textSecondary}
                strokeWidth={2.2}
                strokeDasharray="7 6"
              />
            );
          })}
        </g>
      )}

      {/* Input vectors */}
      {vectors.map((vec, idx) => {
        const vecProgress = (reducedMotion ? 1 : spring({
          frame: Math.max(0, frame - delayFrames - idx * staggerFrames),
          fps,
          config: {damping: 18, stiffness: 130},
        }));
        const color = vec.color ?? defaultPalette[idx % defaultPalette.length];
        const startM = mode === 'polygon' ? polygonSteps[idx].start : origin;
        const endM =
          mode === 'polygon'
            ? polygonSteps[idx].end
            : ([origin[0] + vec.fx * scale, origin[1] + vec.fy * scale] as [number, number]);

        const sx = toSvgX(startM[0]);
        const sy = toSvgY(startM[1]);
        const tx = toSvgX(endM[0]);
        const ty = toSvgY(endM[1]);
        const curX = sx + (tx - sx) * vecProgress;
        const curY = sy + (ty - sy) * vecProgress;

        const angle = Math.atan2(ty - sy, tx - sx);
        const nx = -Math.sin(angle);
        const ny = Math.cos(angle);
        const sideSign = idx % 2 === 0 ? -1 : 1;

        return (
          <g key={`vec-${vec.id ?? idx}`} opacity={vecProgress > 0.02 ? 1 : 0}>
            {drawArrowSegment(sx, sy, curX, curY, color, 4, 13)}
            {vec.label && (
              <SvgLatex
                latex={vec.label}
                x={(sx + curX) / 2 + nx * 26 * sideSign}
                y={(sy + curY) / 2 + ny * 26 * sideSign}
                fontSize={24}
                color={color}
                opacity={vecProgress}
                halo={halo}
              />
            )}
          </g>
        );
      })}

      {/* Resultant vector */}
      {showResultant && vectors.length > 0 && resultantProgress > 0.02 && (
        <g opacity={resultantProgress > 0.02 ? 1 : 0}>
          {drawArrowSegment(ox, oy, resCurX, resCurY, resolvedResultantColor, 5.2, 16)}
          {resultantLabel && (
            <SvgLatex
              latex={resultantLabel}
              x={resCurX + Math.cos(resAngle) * 28}
              y={resCurY + Math.sin(resAngle) * 28}
              fontSize={26}
              color={resolvedResultantColor}
              opacity={resultantProgress}
              halo={halo}
            />
          )}
        </g>
      )}

      {/* Point of application */}
      <circle
        cx={ox}
        cy={oy}
        r={5.5}
        fill={theme.colors.background}
        stroke={theme.colors.textPrimary}
        strokeWidth={2.5}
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
