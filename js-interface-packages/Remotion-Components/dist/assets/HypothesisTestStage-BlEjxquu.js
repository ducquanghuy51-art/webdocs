var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  SvgLatex,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export type HypothesisTailMode = 'two-tailed' | 'right-tailed' | 'left-tailed';

export interface HypothesisTestStageProps extends MotionTimingProps {
  title?: string;
  tailMode?: HypothesisTailMode;
  /** Critical threshold $z_{\\alpha}$ (positive magnitude for two-tailed, signed for one-tailed). */
  criticalValue?: number;
  /** Observed test statistic ($z_{\\text{obs}}$ or $t_{\\text{obs}}$). */
  observedStat: number;
  pValue?: number;
  alpha?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const stdNormalPdf = (z: number): number =>
  Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);

export const HypothesisTestStage: React.FC<HypothesisTestStageProps> = ({
  title = 'Kiểm định Giả thuyết Thống kê',
  tailMode = 'two-tailed',
  criticalValue = 1.96,
  observedStat,
  pValue = 0.014,
  alpha = 0.05,
  width = 880,
  height = 500,
  delayFrames = 0,
  durationFrames = 45,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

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

  const padLeft = 60;
  const padRight = 60;
  const padTop = 76;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const zMin = -4;
  const zMax = 4;
  const yMax = 0.44;

  const toX = (z: number) =>
    padLeft + ((z - zMin) / (zMax - zMin)) * plotW;
  const toY = (y: number) => padTop + plotH - (y / yMax) * plotH;

  const {curveD, rejectionPaths} = useMemo(() => {
    const steps = 160;
    const cmds: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const z = zMin + ((zMax - zMin) * i) / steps;
      cmds.push(
        \`\${i === 0 ? 'M' : 'L'} \${toX(z).toFixed(2)} \${toY(stdNormalPdf(z)).toFixed(2)}\`,
      );
    }

    const buildTail = (fromZ: number, toZ: number): string => {
      const n = 48;
      const pts: string[] = [\`M \${toX(fromZ).toFixed(2)} \${toY(0).toFixed(2)}\`];
      for (let i = 0; i <= n; i++) {
        const z = fromZ + ((toZ - fromZ) * i) / n;
        pts.push(
          \`L \${toX(z).toFixed(2)} \${toY(stdNormalPdf(z)).toFixed(2)}\`,
        );
      }
      pts.push(\`L \${toX(toZ).toFixed(2)} \${toY(0).toFixed(2)} Z\`);
      return pts.join(' ');
    };

    const tails: string[] = [];
    const crit = Math.abs(criticalValue);
    if (tailMode === 'two-tailed') {
      tails.push(buildTail(zMin, -crit), buildTail(crit, zMax));
    } else if (tailMode === 'right-tailed') {
      tails.push(buildTail(criticalValue, zMax));
    } else {
      tails.push(buildTail(zMin, criticalValue));
    }

    return {curveD: cmds.join(' '), rejectionPaths: tails};
  }, [tailMode, criticalValue, plotW, plotH]);

  const rejectNull =
    tailMode === 'two-tailed'
      ? Math.abs(observedStat) >= Math.abs(criticalValue)
      : tailMode === 'right-tailed'
        ? observedStat >= criticalValue
        : observedStat <= criticalValue;

  const pCurve = Math.min(1, progress * 2);
  const pStat = Math.max(0, Math.min(1, (progress - 0.35) * 1.55));
  const clampedObs = Math.max(zMin + 0.1, Math.min(zMax - 0.1, observedStat));
  const obsX = toX(clampedObs);
  const badgeTone = rejectNull ? theme.colors.danger : theme.colors.success;

  return (
    <svg
      viewBox={\`0 0 \${width} \${height}\`}
      width={width}
      height={height}
      role="img"
      aria-label={title}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...style,
      }}
    >
      <text
        x={padLeft}
        y={36}
        fill={theme.colors.textPrimary}
        fontSize={22}
        fontWeight={700}
        fontFamily={theme.typography.fontFamily}
      >
        {title}
      </text>

      {/* Rejection tails */}
      {pCurve > 0.2 &&
        rejectionPaths.map((d, idx) => (
          <path
            key={\`tail-\${idx}\`}
            d={d}
            fill={toRgba(theme.colors.danger, 0.28 * pCurve)}
            stroke="none"
          />
        ))}

      {/* Baseline */}
      <line
        x1={padLeft}
        y1={toY(0)}
        x2={width - padRight}
        y2={toY(0)}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />

      {/* Null distribution curve */}
      <path
        d={curveD}
        fill="none"
        stroke={theme.colors.accent}
        strokeWidth={3}
        opacity={pCurve}
      />

      {/* Observed statistic marker */}
      {pStat > 0 && (
        <g opacity={pStat}>
          <line
            x1={obsX}
            y1={toY(0)}
            x2={obsX}
            y2={padTop + 18}
            stroke={theme.colors.warning}
            strokeWidth={2.8}
            strokeDasharray="6 4"
          />
          <circle
            cx={obsX}
            cy={toY(0)}
            r={5.5}
            fill={theme.colors.warning}
          />
          <SvgLatex
            latex={\`z_{\\\\text{obs}} = \${observedStat.toFixed(2)}\`}
            x={obsX}
            y={toY(0) + 30}
            fontSize={18}
            color={theme.colors.warning}
          />
        </g>
      )}

      {/* Verdict badge */}
      {pStat > 0.7 && (
        <g opacity={Math.min(1, (pStat - 0.7) * 3.33)}>
          <rect
            x={width - padRight - 270}
            y={18}
            width={270}
            height={38}
            rx={10}
            fill={toRgba(badgeTone, 0.16)}
            stroke={badgeTone}
            strokeWidth={1.6}
          />
          <text
            x={width - padRight - 135}
            y={42}
            textAnchor="middle"
            fill={badgeTone}
            fontSize={14}
            fontWeight={700}
            fontFamily={theme.typography.fontFamily}
          >
            {rejectNull ? 'Bác bỏ H₀' : 'Chưa bác bỏ H₀'} · p={pValue.toFixed(3)} (α={alpha})
          </text>
        </g>
      )}
    </svg>
  );
};
`;export{e as default};