import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from '../../contexts/GeometryContext';

export type GeoConicKind = 'ellipse' | 'hyperbola' | 'parabola';

export interface GeoConicProps extends MotionTimingProps {
  /** Conic family: `'ellipse'`, `'hyperbola'`, or `'parabola'`. */
  kind: GeoConicKind;
  /** Center (for ellipse/hyperbola) or vertex (for parabola) in math coordinates. */
  center?: GeoPointInput;
  /** Semi-major axis `a` (ellipse/hyperbola) or focal parameter `p` (parabola: `y^2 = 2px`). */
  a?: number;
  /** Semi-minor / conjugate axis `b` (ellipse/hyperbola). */
  b?: number;
  /** Focal parameter `p` for parabola (`y^2 = 2px`). Overrides `a` when set. */
  p?: number;
  /** Rotation angle around `center` in degrees (default `0`). */
  rotationDeg?: number;
  /** Parameter extent for hyperbola/parabola sampling (default `2.2` for hyperbola, `3.2` for parabola). */
  tMax?: number;
  /** Show foci ($F_1, F_2$ or $F$). */
  showFoci?: boolean;
  /** Show asymptotes (hyperbola only). */
  showAsymptotes?: boolean;
  /** Show directrices ($\Delta_1, \Delta_2$ or $\Delta$). */
  showDirectrices?: boolean;
  /** Optional point on the conic to draw focal radii ($MF_1, MF_2$). */
  focalPoint?: GeoPointInput;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
}

function rotatePoint(
  x: number,
  y: number,
  cx: number,
  cy: number,
  cosR: number,
  sinR: number,
): [number, number] {
  return [cx + x * cosR - y * sinR, cy + x * sinR + y * cosR];
}

export const GeoConic: React.FC<GeoConicProps> = ({
  kind,
  center = [0, 0],
  a = 3,
  b = 2,
  p = 1.5,
  rotationDeg = 0,
  tMax,
  showFoci = true,
  showAsymptotes = false,
  showDirectrices = false,
  focalPoint,
  stroke,
  strokeWidth = 3,
  fill = 'none',
  delayFrames = 0,
  durationFrames = 40,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {toSvgX, toSvgY} = useGeometryCanvas();

  const [cxMath, cyMath] = normalizeGeoPoint(center);
  const rad = (rotationDeg * Math.PI) / 180;
  const cosR = Math.cos(rad);
  const sinR = Math.sin(rad);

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

  const data = useMemo(() => {
    const branches: string[] = [];
    const foci: Array<{x: number; y: number; label: string}> = [];
    const asymptotes: Array<[number, number, number, number]> = [];
    const directrices: Array<[number, number, number, number]> = [];

    const toPath = (pts: Array<[number, number]>) =>
      pts
        .map(
          ([mx, my], idx) =>
            `${idx === 0 ? 'M' : 'L'} ${toSvgX(mx).toFixed(2)} ${toSvgY(my).toFixed(2)}`,
        )
        .join(' ');

    if (kind === 'ellipse') {
      const safeA = Math.max(0.2, a);
      const safeB = Math.max(0.2, b);
      const steps = 96;
      const maxAngle = Math.PI * 2 * progress;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const theta = (maxAngle * i) / steps;
        pts.push(
          rotatePoint(
            safeA * Math.cos(theta),
            safeB * Math.sin(theta),
            cxMath,
            cyMath,
            cosR,
            sinR,
          ),
        );
      }
      branches.push(toPath(pts) + (progress >= 0.999 ? ' Z' : ''));

      const c = Math.sqrt(Math.max(0, safeA * safeA - safeB * safeB));
      if (c > 0.01) {
        const [f1x, f1y] = rotatePoint(-c, 0, cxMath, cyMath, cosR, sinR);
        const [f2x, f2y] = rotatePoint(c, 0, cxMath, cyMath, cosR, sinR);
        foci.push({x: f1x, y: f1y, label: 'F_1'});
        foci.push({x: f2x, y: f2y, label: 'F_2'});
        const dVal = (safeA * safeA) / c;
        const [d1a, d1b] = [
          rotatePoint(-dVal, -safeB * 1.6, cxMath, cyMath, cosR, sinR),
          rotatePoint(-dVal, safeB * 1.6, cxMath, cyMath, cosR, sinR),
        ];
        const [d2a, d2b] = [
          rotatePoint(dVal, -safeB * 1.6, cxMath, cyMath, cosR, sinR),
          rotatePoint(dVal, safeB * 1.6, cxMath, cyMath, cosR, sinR),
        ];
        directrices.push([d1a[0], d1a[1], d1b[0], d1b[1]]);
        directrices.push([d2a[0], d2a[1], d2b[0], d2b[1]]);
      } else {
        foci.push({x: cxMath, y: cyMath, label: 'O'});
      }
    } else if (kind === 'hyperbola') {
      const safeA = Math.max(0.2, a);
      const safeB = Math.max(0.2, b);
      const limit = (tMax ?? 1.5) * progress;
      const steps = 48;
      const rightPts: Array<[number, number]> = [];
      const leftPts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const t = -limit + (2 * limit * i) / steps;
        rightPts.push(
          rotatePoint(
            safeA * Math.cosh(t),
            safeB * Math.sinh(t),
            cxMath,
            cyMath,
            cosR,
            sinR,
          ),
        );
        leftPts.push(
          rotatePoint(
            -safeA * Math.cosh(t),
            safeB * Math.sinh(t),
            cxMath,
            cyMath,
            cosR,
            sinR,
          ),
        );
      }
      branches.push(toPath(rightPts), toPath(leftPts));

      const c = Math.sqrt(safeA * safeA + safeB * safeB);
      const [f1x, f1y] = rotatePoint(-c, 0, cxMath, cyMath, cosR, sinR);
      const [f2x, f2y] = rotatePoint(c, 0, cxMath, cyMath, cosR, sinR);
      foci.push({x: f1x, y: f1y, label: 'F_1'});
      foci.push({x: f2x, y: f2y, label: 'F_2'});

      const asymX = safeA * Math.cosh(tMax ?? 1.5);
      const asymY = (safeB / safeA) * asymX;
      const a1 = rotatePoint(-asymX, -asymY, cxMath, cyMath, cosR, sinR);
      const a2 = rotatePoint(asymX, asymY, cxMath, cyMath, cosR, sinR);
      const b1 = rotatePoint(-asymX, asymY, cxMath, cyMath, cosR, sinR);
      const b2 = rotatePoint(asymX, -asymY, cxMath, cyMath, cosR, sinR);
      asymptotes.push([a1[0], a1[1], a2[0], a2[1]]);
      asymptotes.push([b1[0], b1[1], b2[0], b2[1]]);

      const dVal = (safeA * safeA) / c;
      const d1a = rotatePoint(-dVal, -asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d1b = rotatePoint(-dVal, asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d2a = rotatePoint(dVal, -asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d2b = rotatePoint(dVal, asymY * 0.85, cxMath, cyMath, cosR, sinR);
      directrices.push([d1a[0], d1a[1], d1b[0], d1b[1]]);
      directrices.push([d2a[0], d2a[1], d2b[0], d2b[1]]);
    } else {
      const safeP = Math.max(0.2, p);
      const limit = (tMax ?? 3.2) * progress;
      const steps = 64;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const y = -limit + (2 * limit * i) / steps;
        const x = (y * y) / (2 * safeP);
        pts.push(rotatePoint(x, y, cxMath, cyMath, cosR, sinR));
      }
      branches.push(toPath(pts));

      const [fx, fy] = rotatePoint(safeP / 2, 0, cxMath, cyMath, cosR, sinR);
      foci.push({x: fx, y: fy, label: 'F'});

      const da = rotatePoint(-safeP / 2, -(tMax ?? 3.2), cxMath, cyMath, cosR, sinR);
      const db = rotatePoint(-safeP / 2, tMax ?? 3.2, cxMath, cyMath, cosR, sinR);
      directrices.push([da[0], da[1], db[0], db[1]]);
    }

    return {branches, foci, asymptotes, directrices};
  }, [kind, cxMath, cyMath, a, b, p, cosR, sinR, tMax, progress, toSvgX, toSvgY]);

  if (progress <= 0.002) {
    return null;
  }

  const focalCoords = focalPoint ? normalizeGeoPoint(focalPoint) : null;

  return (
    <g>
      {showAsymptotes &&
        data.asymptotes.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`asym-${idx}`}
            x1={toSvgX(x1)}
            y1={toSvgY(y1)}
            x2={toSvgX(x2)}
            y2={toSvgY(y2)}
            stroke={theme.colors.textSecondary}
            strokeWidth={1.6}
            strokeDasharray="6 6"
            opacity={progress * 0.8}
          />
        ))}

      {showDirectrices &&
        data.directrices.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`dir-${idx}`}
            x1={toSvgX(x1)}
            y1={toSvgY(y1)}
            x2={toSvgX(x2)}
            y2={toSvgY(y2)}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={1.8}
            strokeDasharray="8 5"
            opacity={progress * 0.85}
          />
        ))}

      {data.branches.map((d, idx) => (
        <path
          key={`branch-${idx}`}
          d={d}
          fill={kind === 'ellipse' && fill !== 'none' ? toRgba(fill, 0.16 * progress) : 'none'}
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {focalCoords &&
        progress > 0.7 &&
        data.foci.map((f, idx) => (
          <line
            key={`focal-rad-${idx}`}
            x1={toSvgX(focalCoords[0])}
            y1={toSvgY(focalCoords[1])}
            x2={toSvgX(f.x)}
            y2={toSvgY(f.y)}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={2}
            strokeDasharray="4 4"
            opacity={Math.min(1, (progress - 0.7) * 3.33)}
          />
        ))}

      {showFoci &&
        progress > 0.35 &&
        data.foci.map((f, idx) => {
          const sx = toSvgX(f.x);
          const sy = toSvgY(f.y);
          const op = Math.min(1, (progress - 0.35) * 2);
          return (
            <g key={`focus-${idx}`} opacity={op}>
              <circle
                cx={sx}
                cy={sy}
                r={4.5}
                fill={theme.colors.tones.warning.ink}
                stroke={theme.colors.background}
                strokeWidth={1.8}
              />
              <SvgLatex
                latex={f.label}
                x={sx}
                y={sy + 20}
                fontSize={20}
                color={theme.colors.tones.warning.ink}
              />
            </g>
          );
        })}
    </g>
  );
};
