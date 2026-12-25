import React from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useSpace3D} from '../../contexts/Space3DContext';

export interface SpaceOxyzAxesProps extends MotionTimingProps {
  axisLength?: number;
  showUnitVectors?: boolean;
  showNegativeAxes?: boolean;
  color?: string;
}

const renderArrowHead = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  size = 11
) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const lx = x2 - size * Math.cos(angle - Math.PI / 6);
  const ly = y2 - size * Math.sin(angle - Math.PI / 6);
  const rx = x2 - size * Math.cos(angle + Math.PI / 6);
  const ry = y2 - size * Math.sin(angle + Math.PI / 6);
  return <polygon points={`${x2},${y2} ${lx},${ly} ${rx},${ry}`} fill={color} />;
};

export const SpaceOxyzAxes: React.FC<SpaceOxyzAxesProps> = ({
  axisLength = 3.2,
  showUnitVectors = false,
  showNegativeAxes = false,
  color,
  delayFrames = 0,
  durationFrames = 26,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.axis;
  const frame = useSafeFrame();
  const {project} = useSpace3D();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  if (progress <= 0.01) {
    return null;
  }

  const O = project({x: 0, y: 0, z: 0});
  const X = project({x: axisLength * progress, y: 0, z: 0});
  const Y = project({x: 0, y: axisLength * progress, z: 0});
  const Z = project({x: 0, y: 0, z: axisLength * progress});

  const negX = project({x: -axisLength * 0.55 * progress, y: 0, z: 0});
  const negY = project({x: 0, y: -axisLength * 0.55 * progress, z: 0});
  const negZ = project({x: 0, y: 0, z: -axisLength * 0.55 * progress});

  const ui = project({x: 1, y: 0, z: 0});
  const uj = project({x: 0, y: 1, z: 0});
  const uk = project({x: 0, y: 0, z: 1});

  return (
    <g>
      {showNegativeAxes && (
        <g opacity={0.45}>
          <line x1={O.x} y1={O.y} x2={negX.x} y2={negX.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />
          <line x1={O.x} y1={O.y} x2={negY.x} y2={negY.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />
          <line x1={O.x} y1={O.y} x2={negZ.x} y2={negZ.y} stroke={resolvedColor} strokeWidth={1.8} strokeDasharray="6 5" />
        </g>
      )}

      {/* Ox, Oy, Oz axes */}
      <line x1={O.x} y1={O.y} x2={X.x} y2={X.y} stroke={resolvedColor} strokeWidth={2.6} />
      <line x1={O.x} y1={O.y} x2={Y.x} y2={Y.y} stroke={resolvedColor} strokeWidth={2.6} />
      <line x1={O.x} y1={O.y} x2={Z.x} y2={Z.y} stroke={resolvedColor} strokeWidth={2.6} />

      {renderArrowHead(O.x, O.y, X.x, X.y, resolvedColor)}
      {renderArrowHead(O.x, O.y, Y.x, Y.y, resolvedColor)}
      {renderArrowHead(O.x, O.y, Z.x, Z.y, resolvedColor)}

      <SvgLatex latex="O" x={O.x - 16} y={O.y + 18} fontSize={22} color={resolvedColor} halo />
      <SvgLatex latex="x" x={X.x - 12} y={X.y + 18} fontSize={24} color={theme.colors.textSecondary} opacity={progress} halo />
      <SvgLatex latex="y" x={Y.x + 16} y={Y.y + 4} fontSize={24} color={theme.colors.textSecondary} opacity={progress} halo />
      <SvgLatex latex="z" x={Z.x} y={Z.y - 22} fontSize={24} color={theme.colors.textSecondary} opacity={progress} halo />

      {showUnitVectors && progress > 0.45 && (
        <g opacity={interpolate(progress, [0.45, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>
          <line x1={O.x} y1={O.y} x2={ui.x} y2={ui.y} stroke={theme.colors.tones.danger.ink} strokeWidth={4} />
          {renderArrowHead(O.x, O.y, ui.x, ui.y, theme.colors.tones.danger.ink, 10)}
          <SvgLatex latex="\vec{i}" x={ui.x - 14} y={ui.y - 12} fontSize={20} color={theme.colors.tones.danger.ink} halo />

          <line x1={O.x} y1={O.y} x2={uj.x} y2={uj.y} stroke={theme.colors.tones.success.ink} strokeWidth={4} />
          {renderArrowHead(O.x, O.y, uj.x, uj.y, theme.colors.tones.success.ink, 10)}
          <SvgLatex latex="\vec{j}" x={uj.x} y={uj.y + 20} fontSize={20} color={theme.colors.tones.success.ink} halo />

          <line x1={O.x} y1={O.y} x2={uk.x} y2={uk.y} stroke={theme.colors.accent} strokeWidth={4} />
          {renderArrowHead(O.x, O.y, uk.x, uk.y, theme.colors.accent, 10)}
          <SvgLatex latex="\vec{k}" x={uk.x + 18} y={uk.y} fontSize={20} color={theme.colors.accent} halo />
        </g>
      )}
    </g>
  );
};
