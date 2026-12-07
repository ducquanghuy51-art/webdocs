var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface PolarGridProps {
  /** Radii of concentric polar circles (default \`[1, 2, 3]\`). */
  radii?: number[];
  /** Number of equal angular spokes around \`360°\` (default \`12\`). */
  spokes?: number;
  stroke?: string;
}

export const PolarGrid: React.FC<PolarGridProps> = ({
  radii = [1, 2, 3],
  spokes = 12,
  stroke,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? toRgba(theme.colors.grid, 0.55);
  const {toSvgX, toSvgY} = useCoordinateSystem();

  const ox = toSvgX(0);
  const oy = toSvgY(0);
  const unitPx = Math.abs(toSvgX(1) - ox);
  const maxR = Math.max(...radii, 1);

  return (
    <g>
      {radii.map((r) => (
        <circle
          key={\`polar-r-\${r}\`}
          cx={ox}
          cy={oy}
          r={r * unitPx}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={1.2}
          strokeDasharray="4 4"
        />
      ))}
      {Array.from({length: spokes}, (_, i) => {
        const theta = (i / spokes) * Math.PI * 2;
        return (
          <line
            key={\`polar-sp-\${i}\`}
            x1={ox}
            y1={oy}
            x2={toSvgX(maxR * Math.cos(theta))}
            y2={toSvgY(maxR * Math.sin(theta))}
            stroke={resolvedStroke}
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
};

export interface PolarCurveProps extends MotionTimingProps {
  /** Polar radius function $r(\\theta)$. */
  fn: (theta: number) => number;
  /** Sweep range $[\\theta_{\\min}, \\theta_{\\max}]$ in radians (default \`[0, 2 * Math.PI]\`). */
  thetaDomain?: [number, number];
  /** Number of curve samples (default \`180\`). */
  samples?: number;
  /** Draw sweeping radius ray from origin to active curve tip. */
  showRadiusRay?: boolean;
  /** Shade swept polar sector area. */
  fillArea?: boolean;
  stroke?: string;
  strokeWidth?: number;
}

export const PolarCurve: React.FC<PolarCurveProps> = ({
  fn,
  thetaDomain = [0, Math.PI * 2],
  samples = 180,
  showRadiusRay = true,
  fillArea = false,
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 48,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {plotClipId, toSvgX, toSvgY} = useCoordinateSystem();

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

  const {pathD, areaD, tip} = useMemo(() => {
    const [t0, t1] = thetaDomain;
    const tMax = t0 + (t1 - t0) * progress;
    const count = Math.max(8, Math.round(samples * progress));
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= count; i++) {
      const th = t0 + ((tMax - t0) * i) / count;
      const r = fn(th);
      if (Number.isFinite(r)) {
        pts.push([toSvgX(r * Math.cos(th)), toSvgY(r * Math.sin(th))]);
      }
    }
    const line = pts
      .map(
        ([x, y], idx) =>
          \`\${idx === 0 ? 'M' : 'L'} \${x.toFixed(2)} \${y.toFixed(2)}\`,
      )
      .join(' ');
    const ox = toSvgX(0);
    const oy = toSvgY(0);
    const area =
      pts.length > 1
        ? \`M \${ox.toFixed(2)} \${oy.toFixed(2)} \${pts.map(([x, y]) => \`L \${x.toFixed(2)} \${y.toFixed(2)}\`).join(' ')} Z\`
        : '';
    return {
      pathD: line,
      areaD: area,
      tip: pts.length > 0 ? pts[pts.length - 1] : null,
    };
  }, [fn, thetaDomain, samples, progress, toSvgX, toSvgY]);

  if (progress <= 0.002 || !pathD) {
    return null;
  }

  return (
    <g clipPath={plotClipId ? \`url(#\${plotClipId})\` : undefined}>
      {fillArea && areaD && (
        <path d={areaD} fill={toRgba(resolvedStroke, 0.16)} stroke="none" />
      )}
      <path
        d={pathD}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {showRadiusRay && tip && progress < 0.995 && (
        <g>
          <line
            x1={toSvgX(0)}
            y1={toSvgY(0)}
            x2={tip[0]}
            y2={tip[1]}
            stroke={theme.colors.warning}
            strokeWidth={1.8}
            strokeDasharray="5 4"
          />
          <circle cx={tip[0]} cy={tip[1]} r={4.5} fill={theme.colors.warning} />
        </g>
      )}
    </g>
  );
};
`;export{e as default};