import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  normalizePoint3D,
  type SpacePointInput,
  useSpace3D,
} from '../../contexts/Space3DContext';

export interface SpaceVector3DProps extends MotionTimingProps {
  /** Vector tail in 3D coordinates (default `[0, 0, 0]`). */
  from?: SpacePointInput;
  /** Vector head in 3D coordinates (overrides `direction` when provided). */
  to?: SpacePointInput;
  /** Vector direction `(dx, dy, dz)` relative to `from` (used if `to` is omitted). */
  direction?: SpacePointInput;
  /** Draw dashed coordinate drop projections from `to` onto the `(Oxy)` plane. */
  showProjections?: boolean;
  color?: string;
  strokeWidth?: number;
  label?: string;
}

export const SpaceVector3D: React.FC<SpaceVector3DProps> = ({
  from = [0, 0, 0],
  to,
  direction = [1.5, 1.5, 1.5],
  showProjections = false,
  color,
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const markerId = useSvgId('space-vec3d');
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

  if (progress <= 0.002) {
    return null;
  }

  const pFrom = normalizePoint3D(from);
  const pTo = to
    ? normalizePoint3D(to)
    : (() => {
        const d = normalizePoint3D(direction);
        return {x: pFrom.x + d.x, y: pFrom.y + d.y, z: pFrom.z + d.z};
      })();

  const s1 = project(pFrom);
  const s2 = project(pTo);
  const curX = s1.x + (s2.x - s1.x) * progress;
  const curY = s1.y + (s2.y - s1.y) * progress;

  const footXY = project({x: pTo.x, y: pTo.y, z: 0});
  const footX = project({x: pTo.x, y: 0, z: 0});
  const footY = project({x: 0, y: pTo.y, z: 0});

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          markerWidth="10"
          markerHeight="10"
          refX="7"
          refY="5"
          orient="auto"
        >
          <path d="M 1 1 L 8 5 L 1 9 z" fill={resolvedColor} />
        </marker>
      </defs>

      {showProjections && progress > 0.5 && (
        <g
          stroke={theme.colors.textSecondary}
          strokeWidth={1.4}
          strokeDasharray="4 4"
          opacity={Math.min(0.85, (progress - 0.5) * 2)}
        >
          <line x1={s2.x} y1={s2.y} x2={footXY.x} y2={footXY.y} />
          <line x1={footXY.x} y1={footXY.y} x2={footX.x} y2={footX.y} />
          <line x1={footXY.x} y1={footXY.y} x2={footY.x} y2={footY.y} />
          <circle cx={footXY.x} cy={footXY.y} r={2.5} fill={theme.colors.textSecondary} />
        </g>
      )}

      <line
        x1={s1.x}
        y1={s1.y}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
      />

      {label && progress > 0.65 && (
        <SvgLatex
          latex={label}
          x={s2.x + 16}
          y={s2.y - 16}
          fontSize={22}
          color={resolvedColor}
          opacity={Math.min(1, (progress - 0.65) * 2.85)}
        />
      )}
    </g>
  );
};
