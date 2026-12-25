import type { FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
import { SvgFrame } from '../../svg-frame.js';
import type { RadarChartViewProps } from './types.js';

/** Biểu đồ mạng nhện đa trục so sánh nhiều chiều dữ liệu định lượng. */
export const RadarChartView: FC<RadarChartViewProps> = ({
  axes = ['A', 'B', 'C'],
  series = [],
  maxValue = 100,
  theme,
  tokens: overrides,
  progress,
  width = 500,
  height = 380,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 48 : 20;
  const cx = width / 2;
  const cy = padT + (height - padT - (series.length >= 2 ? 40 : 20)) / 2;
  const r = Math.min(width - 130, height - padT - (series.length >= 2 ? 64 : 44)) * 0.42;
  const n = Math.max(3, axes.length);
  const palette = [t.primary, t.accent, t.secondary, t.highlight];

  const ptAt = (idx: number, ratio: number) => {
    const ang = -Math.PI / 2 + (idx / n) * Math.PI * 2;
    return { x: cx + Math.cos(ang) * r * ratio, y: cy + Math.sin(ang) * r * ratio, ang };
  };

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Radar chart"
      className={className}
      medium={medium}
    >
      {[0.25, 0.5, 0.75, 1].map((ring) => {
        const d = axes
          .map((_, i) => {
            const pt = ptAt(i, ring);
            return `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
          })
          .join(' ') + ' Z';
        return <path key={`ring-${ring}`} d={d} fill="none" stroke={t.grid} />;
      })}
      {axes.map((ax, i) => {
        const end = ptAt(i, 1);
        const lbl = ptAt(i, 1.18);
        const cosA = Math.cos(end.ang);
        const anchor = cosA > 0.25 ? 'start' : cosA < -0.25 ? 'end' : 'middle';
        return (
          <g key={`ax-${i}`}>
            <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke={t.grid} />
            <text
              x={lbl.x}
              y={lbl.y + 4}
              textAnchor={anchor}
              fill={t.ink}
              fontSize={11.5}
              fontWeight={600}
            >
              {ax}
            </text>
          </g>
        );
      })}
      {series.map((s, si) => {
        const col = s.color ?? palette[si % palette.length];
        const d =
          axes
            .map((_, i) => {
              const ratio = Math.max(0, Math.min(1, (s.values[i] ?? 0) / (maxValue || 1))) * p;
              const pt = ptAt(i, ratio);
              return `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
            })
            .join(' ') + ' Z';
        return (
          <path
            key={`rs-${si}`}
            d={d}
            fill={col}
            fillOpacity={0.2}
            stroke={col}
            strokeWidth={2.4}
          />
        );
      })}
      {series.length >= 2 ? (
        <g>
          {series.map((s, si) => {
            const col = s.color ?? palette[si % palette.length];
            const spacing = Math.min(110, (width - 60) / series.length);
            const lx = width / 2 - ((series.length - 1) * spacing) / 2 + si * spacing;
            const ly = height - 14;
            return (
              <g key={`rleg-${si}`}>
                <rect x={lx - 26} y={ly - 6} width={10} height={10} rx={2} fill={col} />
                <text x={lx - 12} y={ly + 3} fill={t.ink} fontSize={11} fontWeight={600}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}
    </SvgFrame>
  );
};
