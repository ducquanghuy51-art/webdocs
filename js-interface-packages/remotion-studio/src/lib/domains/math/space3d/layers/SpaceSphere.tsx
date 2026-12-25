import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  type Point3D,
  toRgba,
  useSafeFrame,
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

export interface SpaceSphereProps extends MotionTimingProps {
  /** Center of the sphere in 3D math coordinates. */
  center?: SpacePointInput;
  /** Sphere radius in 3D math units. */
  radius?: number;
  showCenter?: boolean;
  showEquator?: boolean;
  showMeridian?: boolean;
  /** Optional planar cross-section center (from `fastgeo` `intersectSpherePlane`). */
  sectionCenter?: SpacePointInput;
  /** Optional planar cross-section radius (from `computeSphereSectionRadius`). */
  sectionRadius?: number;
  /** Normal vector of the cross-section plane (default `[0, 0, 1]`). */
  sectionNormal?: SpacePointInput;
  stroke?: string;
  fill?: string;
  sectionColor?: string;
  label?: string;
}

function buildCircleBasis(normal: Point3D): {u: Point3D; v: Point3D} {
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
  return {u, v};
}

export const SpaceSphere: React.FC<SpaceSphereProps> = ({
  center = [0, 0, 0],
  radius = 1.6,
  showCenter = true,
  showEquator = true,
  showMeridian = false,
  sectionCenter,
  sectionRadius,
  sectionNormal = [0, 0, 1],
  stroke,
  fill,
  sectionColor,
  label,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const resolvedSection = sectionColor ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {project, scale} = useSpace3D();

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

  const c3 = normalizePoint3D(center);
  const cProj = project(c3);
  const rPx = Math.max(2, radius * scale);

  const {equatorD, meridianD, sectionD, sectionProj} = useMemo(() => {
    const sampleRing = (
      ringCenter: Point3D,
      r: number,
      u: Point3D,
      v: Point3D,
    ): string => {
      const steps = 64;
      const cmds: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const pt = project({
          x: ringCenter.x + r * (cosT * u.x + sinT * v.x),
          y: ringCenter.y + r * (cosT * u.y + sinT * v.y),
          z: ringCenter.z + r * (cosT * u.z + sinT * v.z),
        });
        cmds.push(
          `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`,
        );
      }
      return cmds.join(' ') + ' Z';
    };

    const eq = sampleRing(
      c3,
      radius,
      {x: 1, y: 0, z: 0},
      {x: 0, y: 1, z: 0},
    );
    const mer = sampleRing(
      c3,
      radius,
      {x: 1, y: 0, z: 0},
      {x: 0, y: 0, z: 1},
    );

    let secD: string | null = null;
    let secProj: {x: number; y: number} | null = null;
    if (sectionCenter && sectionRadius !== undefined && sectionRadius > 0) {
      const sc = normalizePoint3D(sectionCenter);
      const sn = normalizePoint3D(sectionNormal);
      const {u, v} = buildCircleBasis(sn);
      secD = sampleRing(sc, sectionRadius, u, v);
      secProj = project(sc);
    }

    return {equatorD: eq, meridianD: mer, sectionD: secD, sectionProj: secProj};
  }, [c3, radius, sectionCenter, sectionRadius, sectionNormal, project]);

  if (progress <= 0.002) {
    return null;
  }

  return (
    <g opacity={progress}>
      {/* Outer Sphere Silhouette */}
      <circle
        cx={cProj.x}
        cy={cProj.y}
        r={rPx * progress}
        fill={toRgba(resolvedFill, 0.12)}
        stroke={resolvedStroke}
        strokeWidth={2.6}
      />

      {showEquator && (
        <path
          d={equatorD}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={1.8}
          strokeDasharray="6 5"
          opacity={0.85}
        />
      )}

      {showMeridian && (
        <path
          d={meridianD}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={1.5}
          strokeDasharray="4 5"
          opacity={0.65}
        />
      )}

      {sectionD && (
        <g>
          <path
            d={sectionD}
            fill={toRgba(resolvedSection, 0.25)}
            stroke={resolvedSection}
            strokeWidth={2.4}
          />
          {sectionProj && (
            <circle
              cx={sectionProj.x}
              cy={sectionProj.y}
              r={3.5}
              fill={resolvedSection}
            />
          )}
        </g>
      )}

      {showCenter && (
        <circle
          cx={cProj.x}
          cy={cProj.y}
          r={4}
          fill={resolvedStroke}
          stroke={theme.colors.background}
          strokeWidth={1.5}
        />
      )}

      {label && progress > 0.6 && (
        <SvgLatex
          latex={label}
          x={cProj.x}
          y={cProj.y - rPx - 20}
          fontSize={22}
          color={resolvedStroke}
          opacity={Math.min(1, (progress - 0.6) * 2.5)}
        />
      )}
    </g>
  );
};
