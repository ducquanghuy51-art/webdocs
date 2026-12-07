var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  SvgLatex,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface DiscretePMFOutcome {
  x: number | string;
  p: number;
  label?: string;
}

export interface DiscretePMFChartProps extends MotionTimingProps {
  outcomes: DiscretePMFOutcome[];
  title?: string;
  /** Optional expected value $E[X]$ vertical reference marker. */
  expectedValue?: number;
  highlightIndices?: number[];
  width?: number;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const DiscretePMFChart: React.FC<DiscretePMFChartProps> = ({
  outcomes,
  title = 'Phân phối Xác suất Rời rạc P(X = x)',
  expectedValue,
  highlightIndices = [],
  width = 880,
  height = 500,
  color,
  delayFrames = 0,
  durationFrames = 36,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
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

  const padLeft = 80;
  const padRight = 40;
  const padTop = 72;
  const padBottom = 76;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxP = Math.max(0.1, ...outcomes.map((o) => o.p)) * 1.15;
  const n = Math.max(1, outcomes.length);
  const slotW = plotW / n;
  const barW = Math.min(54, slotW * 0.56);
  const hiSet = new Set(highlightIndices);

  const numericXs = outcomes.map((o) => Number(o.x)).filter(Number.isFinite);
  const expXPos =
    expectedValue !== undefined &&
    numericXs.length === outcomes.length &&
    numericXs.length >= 2
      ? (() => {
          const minX = numericXs[0];
          const maxX = numericXs[numericXs.length - 1];
          if (maxX === minX) return null;
          const ratio = (expectedValue - minX) / (maxX - minX);
          return padLeft + slotW / 2 + ratio * (plotW - slotW);
        })()
      : null;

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

      {/* Baseline & Y grid */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const val = maxP * t;
        const y = padTop + plotH * (1 - t);
        return (
          <g key={\`grid-\${t}\`}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke={
                t === 0
                  ? theme.colors.axis
                  : toRgba(theme.colors.grid, 0.45)
              }
              strokeWidth={t === 0 ? 2 : 1}
            />
            <text
              x={padLeft - 12}
              y={y + 5}
              textAnchor="end"
              fill={theme.colors.textMuted}
              fontSize={13}
              fontFamily={theme.typography.monoFamily}
            >
              {val.toFixed(2)}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {outcomes.map((item, idx) => {
        const cx = padLeft + slotW * (idx + 0.5);
        const h = (item.p / maxP) * plotH * progress;
        const yTop = padTop + plotH - h;
        const isHi = hiSet.has(idx);
        const barTone = isHi ? theme.colors.warning : resolvedColor;

        return (
          <g key={\`pmf-\${idx}\`}>
            <rect
              x={cx - barW / 2}
              y={yTop}
              width={barW}
              height={Math.max(0, h)}
              rx={6}
              fill={toRgba(barTone, isHi ? 0.55 : 0.35)}
              stroke={barTone}
              strokeWidth={2}
            />
            {progress > 0.5 && (
              <text
                x={cx}
                y={yTop - 8}
                textAnchor="middle"
                fill={barTone}
                fontSize={14}
                fontWeight={600}
                fontFamily={theme.typography.monoFamily}
                opacity={Math.min(1, (progress - 0.5) * 2)}
              >
                {item.p.toFixed(3).replace(/0+$/, '').replace(/\\.$/, '')}
              </text>
            )}
            <SvgLatex
              latex={item.label ?? String(item.x)}
              x={cx}
              y={padTop + plotH + 26}
              fontSize={18}
              color={theme.colors.textPrimary}
            />
          </g>
        );
      })}

      {/* Expected value marker */}
      {expXPos !== null && progress > 0.6 && (
        <g opacity={Math.min(1, (progress - 0.6) * 2.5)}>
          <line
            x1={expXPos}
            y1={padTop}
            x2={expXPos}
            y2={padTop + plotH}
            stroke={theme.colors.success}
            strokeWidth={2.4}
            strokeDasharray="6 4"
          />
          <SvgLatex
            latex={\`E[X] = \${expectedValue}\`}
            x={expXPos}
            y={padTop - 14}
            fontSize={18}
            color={theme.colors.success}
          />
        </g>
      )}
    </svg>
  );
};
`;export{e as default};