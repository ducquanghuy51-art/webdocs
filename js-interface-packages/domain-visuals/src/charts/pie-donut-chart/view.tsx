import type { FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
import { SvgFrame } from '../../svg-frame.js';
import type { PieDonutChartViewProps } from './types.js';

/** Biểu đồ tròn / vành khuyên (Donut) minh họa cơ cấu tỷ trọng phần trăm. */
export const PieDonutChartView: FC<PieDonutChartViewProps> = ({
  slices = [],
  innerRadiusRatio = 0.52,
  centerLabel,
  theme,
  tokens: overrides,
  progress,
  width = 520,
  height = 340,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 48 : 20;
  const stacked = width < 380;
  const cx = stacked ? width / 2 : width * 0.34;
  const cy = stacked ? padT + (height - padT - 90) / 2 : padT + (height - padT - 20) / 2;
  const rOut = stacked
    ? Math.min(width * 0.34, (height - padT - 100) * 0.44)
    : Math.min(width * 0.26, (height - padT - 30) * 0.44);
  const rIn = rOut * Math.max(0, Math.min(0.85, innerRadiusRatio));
  const total = Math.max(1e-6, slices.reduce((sum, s) => sum + Math.max(0, s.value), 0));
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  const legendBaseX = stacked ? 24 : cx + rOut + 26;
  const legendCols = slices.length > 6 || stacked ? 2 : 1;
  const colStep = Math.max(110, (width - legendBaseX - 16) / legendCols);

  let angleCursor = -Math.PI / 2;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Pie and donut chart"
      className={className}
      medium={medium}
    >
      {slices.map((sl, i) => {
        const frac = Math.max(0, sl.value) / total;
        const sweep = frac * Math.PI * 2 * p;
        const a0 = angleCursor;
        const a1 = angleCursor + sweep;
        angleCursor += frac * Math.PI * 2;
        if (sweep <= 0.001) return null;
        const large = sweep > Math.PI ? 1 : 0;
        const x0 = cx + Math.cos(a0) * rOut;
        const y0 = cy + Math.sin(a0) * rOut;
        const x1 = cx + Math.cos(a1) * rOut;
        const y1 = cy + Math.sin(a1) * rOut;
        const ix1 = cx + Math.cos(a1) * rIn;
        const iy1 = cy + Math.sin(a1) * rIn;
        const ix0 = cx + Math.cos(a0) * rIn;
        const iy0 = cy + Math.sin(a0) * rIn;
        const d =
          rIn > 0
            ? `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOut} ${rOut} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z`
            : `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOut} ${rOut} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
        const col = sl.color ?? palette[i % palette.length];
        return <path key={`slice-${i}`} d={d} fill={col} stroke={t.canvas} strokeWidth={1.6} />;
      })}
      {centerLabel && rIn > 20 ? (
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill={t.ink}
          fontSize={14}
          fontWeight={800}
        >
          {centerLabel}
        </text>
      ) : null}
      {slices.map((sl, i) => {
        const col = sl.color ?? palette[i % palette.length];
        const colIdx = i % legendCols;
        const rowIdx = Math.floor(i / legendCols);
        const lx = legendBaseX + colIdx * colStep;
        const ly = stacked ? cy + rOut + 24 + rowIdx * 22 : padT + 26 + rowIdx * 26;
        const pct = ((Math.max(0, sl.value) / total) * 100).toFixed(1);
        return (
          <g key={`leg-${i}`}>
            <rect x={lx} y={ly - 10} width={11} height={11} rx={3} fill={col} />
            <text x={lx + 17} y={ly} fill={t.ink} fontSize={11.5} fontWeight={600}>
              {sl.label} ({pct}%)
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};
