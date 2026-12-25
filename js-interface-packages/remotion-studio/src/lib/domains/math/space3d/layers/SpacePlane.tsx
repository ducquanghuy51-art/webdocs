import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  type Point3D,
  toRgba,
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

export interface SpacePlaneProps extends MotionTimingProps {
  /** Point on the plane in 3D math coordinates (used with `normal`). */
  point?: SpacePointInput;
  /** Plane normal vector `(a, b, c)` (default `[0, 0, 1]`). */
  normal?: SpacePointInput;
  /** Optional explicit 4 corner points overriding `point` + `normal`. */
  corners?: readonly [
    SpacePointInput,
    SpacePointInput,
    SpacePointInput,
    SpacePointInput,
  ];
  /** Half-width of the rendered plane patch in math units (default `2.4`). */
  halfSize?: number;
  /** Number of grid subdivisions per axis (default `4`, `0` disables grid). */
  gridDivisions?: number;
  /** Draw the normal vector arrow originating at `point`. */
  showNormal?: boolean;
  /** Length of the normal vector arrow in math units (default `1.2`). */
  normalLength?: number;
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  label?: string;
}

function buildPlaneBasis(normal: Point3D): {u: Point3D; v: Point3D; n: Point3D} {
  const len = Math.hypot(normal.x, normal.y, normal.z) || 1;
  const n = {x: normal.x / len, y: normal.y / len, z: normal.z / len};
  const ref =
    Math.abs(n.z) < 0.9 ? {x: 0, y: 0, z: 1} : {x: 1, y: 0, z: 0};
  const ux = ref.y * n.z - ref.z * n.y;
  const uy = ref.z * n.x - ref.x * n.z;
  const uz = ref.x * n.y - ref.y * n.x;
  const uLen = Math.hypot(ux, uy, uz) || 1;
  const u = {x: ux / uLen, y: uy / uLen, z: uz / uLen};
  const v = {
    x: n.y * u.z - n.z * u.y,
    y: n.z * u.x - n.x * u.z,
    z: n.x * u.y - n.y * u.x,
  };
  return {u, v, n};
}

export const SpacePlane: React.FC<SpacePlaneProps> = ({
  point = [0, 0, 0],
  normal = [0, 0, 1],
  corners,
  halfSize = 2.4,
  gridDivisions = 4,
  showNormal = false,
  normalLength = 1.2,
  fill,
  fillOpacity = 0.16,
  stroke,
  label,
  delayFrames = 0,
  durationFrames = 28,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const frame = useSafeFrame();
  const markerId = useSvgId('space-plane-n');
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

  const {polyPts, gridLines, normalArrow, labelPos} = useMemo(() => {
    const p0 = normalizePoint3D(point);
    const n0 = normalizePoint3D(normal);
    const {u, v, n} = buildPlaneBasis(n0);

    const c3d: [Point3D, Point3D, Point3D, Point3D] = corners
      ? [
          normalizePoint3D(corners[0]),
          normalizePoint3D(corners[1]),
          normalizePoint3D(corners[2]),
          normalizePoint3D(corners[3]),
        ]
      : [
          {
            x: p0.x - halfSize * u.x - halfSize * v.x,
            y: p0.y - halfSize * u.y - halfSize * v.y,
            z: p0.z - halfSize * u.z - halfSize * v.z,
          },
          {
            x: p0.x + halfSize * u.x - halfSize * v.x,
            y: p0.y + halfSize * u.y - halfSize * v.y,
            z: p0.z + halfSize * u.z - halfSize * v.z,
          },
          {
            x: p0.x + halfSize * u.x + halfSize * v.x,
            y: p0.y + halfSize * u.y + halfSize * v.y,
            z: p0.z + halfSize * u.z + halfSize * v.z,
          },
          {
            x: p0.x - halfSize * u.x + halfSize * v.x,
            y: p0.y - halfSize * u.y + halfSize * v.y,
            z: p0.z - halfSize * u.z + halfSize * v.z,
          },
        ];

    const projCorners = c3d.map(project);
    const lines: Array<{x1: number; y1: number; x2: number; y2: number}> = [];
    if (gridDivisions > 1) {
      for (let i = 1; i < gridDivisions; i++) {
        const t = i / gridDivisions;
        const a1 = project({
          x: c3d[0].x + (c3d[1].x - c3d[0].x) * t,
          y: c3d[0].y + (c3d[1].y - c3d[0].y) * t,
          z: c3d[0].z + (c3d[1].z - c3d[0].z) * t,
        });
        const a2 = project({
          x: c3d[3].x + (c3d[2].x - c3d[3].x) * t,
          y: c3d[3].y + (c3d[2].y - c3d[3].y) * t,
          z: c3d[3].z + (c3d[2].z - c3d[3].z) * t,
        });
        lines.push({x1: a1.x, y1: a1.y, x2: a2.x, y2: a2.y});

        const b1 = project({
          x: c3d[0].x + (c3d[3].x - c3d[0].x) * t,
          y: c3d[0].y + (c3d[3].y - c3d[0].y) * t,
          z: c3d[0].z + (c3d[3].z - c3d[0].z) * t,
        });
        const b2 = project({
          x: c3d[1].x + (c3d[2].x - c3d[1].x) * t,
          y: c3d[1].y + (c3d[2].y - c3d[1].y) * t,
          z: c3d[1].z + (c3d[2].z - c3d[1].z) * t,
        });
        lines.push({x1: b1.x, y1: b1.y, x2: b2.x, y2: b2.y});
      }
    }

    const nStart = project(p0);
    const nEnd = project({
      x: p0.x + n.x * normalLength,
      y: p0.y + n.y * normalLength,
      z: p0.z + n.z * normalLength,
    });

    return {
      polyPts: projCorners
        .map((pt) => `${pt.x.toFixed(2)},${pt.y.toFixed(2)}`)
        .join(' '),
      gridLines: lines,
      normalArrow: {x1: nStart.x, y1: nStart.y, x2: nEnd.x, y2: nEnd.y},
      labelPos: projCorners[2],
    };
  }, [point, normal, corners, halfSize, gridDivisions, normalLength, project]);

  if (progress <= 0.002) {
    return null;
  }

  return (
    <g opacity={progress}>
      {showNormal && (
        <defs>
          <marker
            id={markerId}
            markerWidth="10"
            markerHeight="10"
            refX="7"
            refY="5"
            orient="auto"
          >
            <path d="M 1 1 L 8 5 L 1 9 z" fill={theme.colors.tones.warning.ink} />
          </marker>
        </defs>
      )}

      <polygon
        points={polyPts}
        fill={toRgba(resolvedFill, fillOpacity)}
        stroke={resolvedStroke}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {gridLines.map((gl, idx) => (
        <line
          key={`grid-${idx}`}
          x1={gl.x1}
          y1={gl.y1}
          x2={gl.x2}
          y2={gl.y2}
          stroke={toRgba(resolvedStroke, 0.3)}
          strokeWidth={1}
        />
      ))}

      {showNormal && (
        <line
          x1={normalArrow.x1}
          y1={normalArrow.y1}
          x2={normalArrow.x2}
          y2={normalArrow.y2}
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={2.5}
          markerEnd={`url(#${markerId})`}
        />
      )}

      {label && progress > 0.65 && (
        <SvgLatex
          latex={label}
          x={labelPos.x + 18}
          y={labelPos.y}
          fontSize={22}
          color={resolvedStroke}
          opacity={Math.min(1, (progress - 0.65) * 2.85)}
        />
      )}
    </g>
  );
};
