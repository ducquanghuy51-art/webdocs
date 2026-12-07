var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from './GeometryContext';

export type GeoTransformMode =
  | 'translate'
  | 'rotate'
  | 'reflect-point'
  | 'reflect-line'
  | 'homothety'
  | 'invert';

export interface GeoTransformMorphProps extends MotionTimingProps {
  /** Vertices of the source polygon/shape in math coordinates. */
  sourcePoints: GeoPointInput[];
  /** Explicit target vertices (optional; computed automatically from \`mode\` when omitted). */
  targetPoints?: GeoPointInput[];
  /** Transformation family used for visual guides & automatic target computation. */
  mode?: GeoTransformMode;
  /** Translation vector \`[dx, dy]\` for \`'translate'\`. */
  vector?: [number, number];
  /** Center point for \`'rotate'\`, \`'reflect-point'\`, \`'homothety'\`, or \`'invert'\`. */
  center?: GeoPointInput;
  /** Rotation angle in degrees for \`'rotate'\`. */
  angleDeg?: number;
  /** Scale factor \`k\` for \`'homothety'\`. */
  scale?: number;
  /** Inversion circle radius \`R\` for \`'invert'\`. */
  inversionRadius?: number;
  /** Symmetry axis \`[P1, P2]\` for \`'reflect-line'\`. */
  axisLine?: [GeoPointInput, GeoPointInput];
  /** Draw dashed construction rays / guides between source and image vertices. */
  showGuides?: boolean;
  sourceColor?: string;
  targetColor?: string;
  strokeWidth?: number;
}

function transformPoint(
  pt: [number, number],
  mode: GeoTransformMode,
  opts: {
    vector: [number, number];
    center: [number, number];
    angleDeg: number;
    scale: number;
    inversionRadius: number;
    axisLine?: [[number, number], [number, number]];
  },
): [number, number] {
  const [x, y] = pt;
  const [cx, cy] = opts.center;
  if (mode === 'translate') {
    return [x + opts.vector[0], y + opts.vector[1]];
  }
  if (mode === 'rotate') {
    const rad = (opts.angleDeg * Math.PI) / 180;
    const dx = x - cx;
    const dy = y - cy;
    return [
      cx + dx * Math.cos(rad) - dy * Math.sin(rad),
      cy + dx * Math.sin(rad) + dy * Math.cos(rad),
    ];
  }
  if (mode === 'reflect-point') {
    return [2 * cx - x, 2 * cy - y];
  }
  if (mode === 'homothety') {
    return [cx + opts.scale * (x - cx), cy + opts.scale * (y - cy)];
  }
  if (mode === 'invert') {
    const dx = x - cx;
    const dy = y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 < 1e-6) return [cx, cy];
    const factor = (opts.inversionRadius * opts.inversionRadius) / d2;
    return [cx + dx * factor, cy + dy * factor];
  }
  // reflect-line
  const [p1, p2] = opts.axisLine ?? [
    [0, -1],
    [0, 1],
  ];
  const vx = p2[0] - p1[0];
  const vy = p2[1] - p1[1];
  const len2 = vx * vx + vy * vy || 1;
  const t = ((x - p1[0]) * vx + (y - p1[1]) * vy) / len2;
  const projX = p1[0] + t * vx;
  const projY = p1[1] + t * vy;
  return [2 * projX - x, 2 * projY - y];
}

export const GeoTransformMorph: React.FC<GeoTransformMorphProps> = ({
  sourcePoints,
  targetPoints,
  mode = 'translate',
  vector = [3, 1.5],
  center = [0, 0],
  angleDeg = 90,
  scale = 1.6,
  inversionRadius = 2,
  axisLine,
  showGuides = true,
  sourceColor,
  targetColor,
  strokeWidth = 2.6,
  delayFrames = 0,
  durationFrames = 42,
}) => {
  const theme = useVideoTheme();
  const resolvedSource = sourceColor ?? theme.colors.textSecondary;
  const resolvedTarget = targetColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const markerId = useSvgId('geo-morph');
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();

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

  const {srcPts, tgtPts, interpPts, centerNorm, axisNorm} = useMemo(() => {
    const src = sourcePoints.map(normalizeGeoPoint);
    const cNorm = normalizeGeoPoint(center);
    const aNorm: [[number, number], [number, number]] | undefined = axisLine
      ? [normalizeGeoPoint(axisLine[0]), normalizeGeoPoint(axisLine[1])]
      : undefined;

    const tgt =
      targetPoints && targetPoints.length === src.length
        ? targetPoints.map(normalizeGeoPoint)
        : src.map((pt) =>
            transformPoint(pt, mode, {
              vector,
              center: cNorm,
              angleDeg,
              scale,
              inversionRadius,
              axisLine: aNorm,
            }),
          );

    const interp: Array<[number, number]> = src.map((s, idx) => {
      const t = tgt[idx];
      if (mode === 'rotate' && !targetPoints) {
        const curAngle = ((angleDeg * progress) * Math.PI) / 180;
        const dx = s[0] - cNorm[0];
        const dy = s[1] - cNorm[1];
        return [
          cNorm[0] + dx * Math.cos(curAngle) - dy * Math.sin(curAngle),
          cNorm[1] + dx * Math.sin(curAngle) + dy * Math.cos(curAngle),
        ];
      }
      return [s[0] + (t[0] - s[0]) * progress, s[1] + (t[1] - s[1]) * progress];
    });

    return {srcPts: src, tgtPts: tgt, interpPts: interp, centerNorm: cNorm, axisNorm: aNorm};
  }, [
    sourcePoints,
    targetPoints,
    mode,
    vector,
    center,
    angleDeg,
    scale,
    inversionRadius,
    axisLine,
    progress,
  ]);

  if (srcPts.length === 0) {
    return null;
  }

  const toPolyPoints = (pts: Array<[number, number]>) =>
    pts.map(([x, y]) => \`\${toSvgX(x).toFixed(2)},\${toSvgY(y).toFixed(2)}\`).join(' ');

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          markerWidth="9"
          markerHeight="9"
          refX="6"
          refY="4.5"
          orient="auto"
        >
          <path d="M 1 1 L 7 4.5 L 1 8 z" fill={theme.colors.warning} />
        </marker>
      </defs>

      {/* Reference Center / Axis / Inversion Circle */}
      {mode === 'invert' && (
        <circle
          cx={toSvgX(centerNorm[0])}
          cy={toSvgY(centerNorm[1])}
          r={inversionRadius * pxPerUnit}
          fill="none"
          stroke={theme.colors.warning}
          strokeWidth={2}
          strokeDasharray="7 5"
        />
      )}

      {(mode === 'rotate' ||
        mode === 'reflect-point' ||
        mode === 'homothety' ||
        mode === 'invert') && (
        <circle
          cx={toSvgX(centerNorm[0])}
          cy={toSvgY(centerNorm[1])}
          r={4.5}
          fill={theme.colors.warning}
        />
      )}

      {mode === 'reflect-line' && axisNorm && (
        <line
          x1={toSvgX(axisNorm[0][0])}
          y1={toSvgY(axisNorm[0][1])}
          x2={toSvgX(axisNorm[1][0])}
          y2={toSvgY(axisNorm[1][1])}
          stroke={theme.colors.warning}
          strokeWidth={2.2}
          strokeDasharray="8 5"
        />
      )}

      {/* Source ghost shape */}
      <polygon
        points={toPolyPoints(srcPts)}
        fill={toRgba(resolvedSource, 0.1)}
        stroke={resolvedSource}
        strokeWidth={2}
        strokeDasharray="5 4"
      />

      {/* Construction guide rays */}
      {showGuides &&
        progress > 0.05 &&
        srcPts.map((s, idx) => {
          const end = interpPts[idx];
          return (
            <line
              key={\`guide-\${idx}\`}
              x1={toSvgX(s[0])}
              y1={toSvgY(s[1])}
              x2={toSvgX(end[0])}
              y2={toSvgY(end[1])}
              stroke={theme.colors.warning}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              markerEnd={mode === 'translate' ? \`url(#\${markerId})\` : undefined}
              opacity={0.75}
            />
          );
        })}

      {/* Animated morphed image shape */}
      {progress > 0.002 && (
        <polygon
          points={toPolyPoints(interpPts)}
          fill={toRgba(resolvedTarget, 0.22 * progress)}
          stroke={resolvedTarget}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      )}

      {progress >= 0.99 &&
        tgtPts.map(([x, y], idx) => (
          <circle
            key={\`tgt-pt-\${idx}\`}
            cx={toSvgX(x)}
            cy={toSvgY(y)}
            r={3.8}
            fill={resolvedTarget}
          />
        ))}
    </g>
  );
};
`;export{e as default};