var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface SlopeFieldProps extends MotionTimingProps {
  /** Derivative function $y' = f(x, y)$. */
  derivativeFn: (x: number, y: number) => number;
  /** Grid columns across \`xDomain\` (default \`14\`). */
  cols?: number;
  /** Grid rows across \`yDomain\` (default \`10\`). */
  rows?: number;
  /** Optional ODE solution trajectory points (e.g. from \`fromFastCalcOdeTrajectory\`). */
  solutionPoints?: Array<[number, number]>;
  fieldColor?: string;
  solutionColor?: string;
}

export const SlopeField: React.FC<SlopeFieldProps> = ({
  derivativeFn,
  cols = 14,
  rows = 10,
  solutionPoints,
  fieldColor,
  solutionColor,
  delayFrames = 0,
  durationFrames = 45,
}) => {
  const theme = useVideoTheme();
  const resolvedField = fieldColor ?? theme.colors.textMuted;
  const resolvedSolution = solutionColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {xDomain, yDomain, plotClipId, toSvgX, toSvgY} = useCoordinateSystem();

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

  const segments = useMemo(() => {
    const [x0, x1] = xDomain;
    const [y0, y1] = yDomain;
    const dxStep = (x1 - x0) / Math.max(2, cols);
    const dyStep = (y1 - y0) / Math.max(2, rows);
    const segLenPx = 14;
    const out: Array<{x1: number; y1: number; x2: number; y2: number}> = [];

    for (let ix = 0; ix <= cols; ix++) {
      const x = x0 + ix * dxStep;
      for (let iy = 0; iy <= rows; iy++) {
        const y = y0 + iy * dyStep;
        const slope = derivativeFn(x, y);
        if (!Number.isFinite(slope)) continue;
        const cx = toSvgX(x);
        const cy = toSvgY(y);
        // Compute SVG tangent direction accounting for domain scaling
        const sxPerUnit = Math.abs(toSvgX(1) - toSvgX(0)) || 1;
        const syPerUnit = Math.abs(toSvgY(1) - toSvgY(0)) || 1;
        const vx = sxPerUnit;
        const vy = -slope * syPerUnit;
        const len = Math.hypot(vx, vy) || 1;
        const hx = (vx / len) * (segLenPx / 2);
        const hy = (vy / len) * (segLenPx / 2);
        out.push({x1: cx - hx, y1: cy - hy, x2: cx + hx, y2: cy + hy});
      }
    }
    return out;
  }, [derivativeFn, cols, rows, xDomain, yDomain, toSvgX, toSvgY]);

  if (progress <= 0.002) {
    return null;
  }

  const pField = Math.min(1, progress * 2.2);
  const pSol = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));

  const solPath =
    solutionPoints && solutionPoints.length > 1 && pSol > 0
      ? solutionPoints
          .slice(0, Math.max(2, Math.ceil(solutionPoints.length * pSol)))
          .map(
            ([x, y], idx) =>
              \`\${idx === 0 ? 'M' : 'L'} \${toSvgX(x).toFixed(2)} \${toSvgY(y).toFixed(2)}\`,
          )
          .join(' ')
      : '';

  return (
    <g clipPath={plotClipId ? \`url(#\${plotClipId})\` : undefined}>
      <g
        stroke={toRgba(resolvedField, 0.72 * pField)}
        strokeWidth={1.6}
        strokeLinecap="round"
      >
        {segments.map((s, idx) => (
          <line key={\`sf-\${idx}\`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
        ))}
      </g>

      {solPath && (
        <path
          d={solPath}
          fill="none"
          stroke={resolvedSolution}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};
`;export{e as default};