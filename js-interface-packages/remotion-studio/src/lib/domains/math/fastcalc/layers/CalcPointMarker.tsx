import React from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useCoordinateSystem} from '../../contexts/CoordinateContext';
import {normalizePoint2D, Point2DInput} from '../../contexts/fastcalcTypes';

export type PointLabelPosition =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left';

export interface CalcPointMarkerProps extends MotionTimingProps {
  x?: number;
  y?: number;
  at?: Point2DInput;
  label?: string;
  labelPosition?: PointLabelPosition;
  labelOffset?: number;
  color?: string;
  radius?: number;
  filled?: boolean;
  projectToAxes?: boolean;
  xTickLabel?: string;
  yTickLabel?: string;
}

const getLabelOffset = (
  pos: PointLabelPosition,
  dist: number
): {dx: number; dy: number; anchor: 'start' | 'center' | 'end'} => {
  switch (pos) {
    case 'top':
      return {dx: 0, dy: -dist, anchor: 'center'};
    case 'bottom':
      return {dx: 0, dy: dist + 4, anchor: 'center'};
    case 'left':
      return {dx: -dist, dy: 0, anchor: 'end'};
    case 'right':
      return {dx: dist, dy: 0, anchor: 'start'};
    case 'top-left':
      return {dx: -dist * 0.85, dy: -dist * 0.85, anchor: 'end'};
    case 'bottom-left':
      return {dx: -dist * 0.85, dy: dist * 0.85, anchor: 'end'};
    case 'bottom-right':
      return {dx: dist * 0.85, dy: dist * 0.85, anchor: 'start'};
    case 'top-right':
    default:
      return {dx: dist * 0.85, dy: -dist * 0.85, anchor: 'start'};
  }
};

export const CalcPointMarker: React.FC<CalcPointMarkerProps> = ({
  x,
  y,
  at,
  label,
  labelPosition = 'top-right',
  labelOffset = 22,
  color,
  radius = 7,
  filled = true,
  projectToAxes = false,
  xTickLabel,
  yTickLabel,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedColor = color ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {plotBounds, toSvgX, toSvgY} = useCoordinateSystem();

  const localFrame = Math.max(0, frame - delayFrames);
  const pop = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 16, stiffness: 160},
  }));

  const projProgress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= delayFrames
        ? 1
        : 0;

  const [resolvedX, resolvedY] = at !== undefined ? normalizePoint2D(at) : [x ?? 0, y ?? 0];
  const sx = toSvgX(resolvedX);
  const sy = toSvgY(resolvedY);
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));

  const {dx, dy, anchor} = getLabelOffset(labelPosition, labelOffset);

  const projToXEndY = sy + (originSvgY - sy) * projProgress;
  const projToYEndX = sx + (originSvgX - sx) * projProgress;

  return (
    <g opacity={frame >= delayFrames ? 1 : 0}>
      {projectToAxes && projProgress > 0.01 && (
        <>
          <line
            x1={sx}
            y1={sy}
            x2={sx}
            y2={projToXEndY}
            stroke={resolvedColor}
            strokeWidth={2}
            strokeDasharray="7 6"
            opacity={0.8}
          />
          <line
            x1={sx}
            y1={sy}
            x2={projToYEndX}
            y2={sy}
            stroke={resolvedColor}
            strokeWidth={2}
            strokeDasharray="7 6"
            opacity={0.8}
          />
          {xTickLabel && (
            <SvgLatex
              latex={xTickLabel}
              x={sx}
              y={originSvgY + (sy <= originSvgY ? 22 : -22)}
              fontSize={20}
              color={resolvedColor}
              anchor="center"
              opacity={projProgress}
              halo
            />
          )}
          {yTickLabel && (
            <SvgLatex
              latex={yTickLabel}
              x={originSvgX + (sx >= originSvgX ? -14 : 14)}
              y={sy}
              fontSize={20}
              color={resolvedColor}
              anchor={sx >= originSvgX ? 'end' : 'start'}
              opacity={projProgress}
              halo
            />
          )}
        </>
      )}

      <circle
        cx={sx}
        cy={sy}
        r={radius * pop}
        fill={filled ? resolvedColor : theme.colors.background}
        stroke={resolvedColor}
        strokeWidth={filled ? 2.5 : 3.5}
      />

      {label && (
        <SvgLatex
          latex={label}
          x={sx + dx}
          y={sy + dy}
          fontSize={23}
          color={resolvedColor}
          anchor={anchor}
          opacity={pop}
          halo
        />
      )}
    </g>
  );
};
