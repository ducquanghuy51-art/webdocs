var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  SvgLatex,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface DistributionCurveProps extends MotionTimingProps {
  /** Optional custom PDF function $f(x)$ (defaults to Normal distribution with \`mean\` & \`stdDev\`). */
  pdfFn?: (x: number) => number;
  /** Mean $\\mu$ for built-in Normal PDF and sigma markers (default \`0\`). */
  mean?: number;
  /** Standard deviation $\\sigma > 0$ for built-in Normal PDF (default \`1\`). */
  stdDev?: number;
  /** Optional shaded probability interval $[a, b]$ ($P(a \\le X \\le b)$). */
  shadeRange?: [number, number];
  /** Show vertical dashed markers at $\\mu$ and $\\mu \\pm \\sigma$. */
  showSigmaMarkers?: boolean;
  /** Number of samples across \`xDomain\` (default \`160\`). */
  samples?: number;
  stroke?: string;
  shadeColor?: string;
  strokeWidth?: number;
}

const normalPdf = (x: number, mean: number, stdDev: number): number => {
  const s = Math.max(1e-4, stdDev);
  const z = (x - mean) / s;
  return Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI));
};

export const DistributionCurve: React.FC<DistributionCurveProps> = ({
  pdfFn,
  mean = 0,
  stdDev = 1,
  shadeRange,
  showSigmaMarkers = true,
  samples = 160,
  stroke,
  shadeColor,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 42,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedShade = shadeColor ?? resolvedStroke;
  const frame = useSafeFrame();
  const {xDomain, plotClipId, toSvgX, toSvgY} = useCoordinateSystem();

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

  const evalPdf = pdfFn ?? ((x: number) => normalPdf(x, mean, stdDev));

  const {curvePath, shadePath} = useMemo(() => {
    const [x0, x1] = xDomain;
    const maxX = x0 + (x1 - x0) * progress;
    const count = Math.max(8, Math.round(samples * progress));
    const cmds: string[] = [];
    for (let i = 0; i <= count; i++) {
      const x = x0 + ((maxX - x0) * i) / count;
      const y = evalPdf(x);
      cmds.push(
        \`\${i === 0 ? 'M' : 'L'} \${toSvgX(x).toFixed(2)} \${toSvgY(y).toFixed(2)}\`,
      );
    }

    let areaD = '';
    if (shadeRange && progress > 0.35) {
      const [sa, sb] = shadeRange;
      const a = Math.max(x0, Math.min(sa, sb));
      const b = Math.min(x1, Math.max(sa, sb));
      if (b > a) {
        const sSteps = 64;
        const sPts: Array<[number, number]> = [];
        for (let i = 0; i <= sSteps; i++) {
          const x = a + ((b - a) * i) / sSteps;
          sPts.push([toSvgX(x), toSvgY(evalPdf(x))]);
        }
        const yZero = toSvgY(0);
        areaD =
          \`M \${toSvgX(a).toFixed(2)} \${yZero.toFixed(2)} \` +
          sPts.map(([sx, sy]) => \`L \${sx.toFixed(2)} \${sy.toFixed(2)}\`).join(' ') +
          \` L \${toSvgX(b).toFixed(2)} \${yZero.toFixed(2)} Z\`;
      }
    }

    return {curvePath: cmds.join(' '), shadePath: areaD};
  }, [xDomain, progress, samples, evalPdf, shadeRange, toSvgX, toSvgY]);

  if (progress <= 0.002) {
    return null;
  }

  const pShade = Math.max(0, Math.min(1, (progress - 0.35) * 2));
  const yZero = toSvgY(0);

  return (
    <g clipPath={plotClipId ? \`url(#\${plotClipId})\` : undefined}>
      {shadePath && pShade > 0 && (
        <path
          d={shadePath}
          fill={toRgba(resolvedShade, 0.25 * pShade)}
          stroke="none"
        />
      )}

      {showSigmaMarkers && progress > 0.5 && (
        <g opacity={Math.min(0.85, (progress - 0.5) * 2)}>
          {[
            {x: mean, label: '\\\\mu'},
            {x: mean - stdDev, label: '\\\\mu-\\\\sigma'},
            {x: mean + stdDev, label: '\\\\mu+\\\\sigma'},
          ].map((m, idx) => (
            <g key={\`sigma-\${idx}\`}>
              <line
                x1={toSvgX(m.x)}
                y1={yZero}
                x2={toSvgX(m.x)}
                y2={toSvgY(evalPdf(m.x))}
                stroke={theme.colors.textMuted}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
              <SvgLatex
                latex={m.label}
                x={toSvgX(m.x)}
                y={yZero + 22}
                fontSize={16}
                color={theme.colors.textSecondary}
              />
            </g>
          ))}
        </g>
      )}

      <path
        d={curvePath}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};
`;export{e as default};