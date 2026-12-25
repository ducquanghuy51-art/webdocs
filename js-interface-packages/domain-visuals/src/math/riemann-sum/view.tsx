import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { RiemannSumViewProps } from './types.js';

/** Tổng Riemann: các hình chữ nhật xấp xỉ diện tích dưới đồ thị hàm số trên [a, b]. */
export const RiemannSumView: FC<RiemannSumViewProps> = ({
  fn,
  a,
  b,
  n,
  rule = 'left',
  exactValue,
  theme,
  edition,
  progress,
  width = 560,
  height = 320,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'rs'}-arrow-${reactId}`;
  const count = Math.max(1, Math.min(200, Math.round(n)));
  const padL = 48;
  const padR = 28;
  const padT = title ? 54 : 32;
  const padB = 56;
  const dx = (b - a) / count;
  const samples = Array.from({ length: 121 }, (_, i) => {
    const x = a + ((b - a) * i) / 120;
    return { x, y: fn(x) };
  });
  const ys = samples.map((s) => s.y).filter(Number.isFinite);
  const minY = Math.min(0, ...ys);
  const maxY = Math.max(0.0001, ...ys);
  const span = maxY - minY || 1;
  const toX = (x: number) => padL + ((x - a) / (b - a || 1)) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / span) * (height - padT - padB);
  const curve = samples.map((s, i) => `${i === 0 ? 'M' : 'L'} ${toX(s.x).toFixed(1)} ${toY(s.y).toFixed(1)}`).join(' ');
  let sum = 0;
  const rects = Array.from({ length: count }, (_, i) => {
    const x0 = a + i * dx;
    const sampleX = rule === 'left' ? x0 : rule === 'right' ? x0 + dx : x0 + dx / 2;
    const y = fn(sampleX);
    sum += y * dx;
    return { x0, y };
  });
  const visible = Math.max(0, Math.round(count * p));
  const zeroY = toY(0);

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Riemann sum" className={className}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      {/* Horizontal gridlines + y ticks */}
      {[minY, (minY + maxY) / 2, maxY].map((yv, idx) => (
        <g key={`rs-y-${idx}`}>
          <line x1={padL} y1={toY(yv)} x2={width - padR} y2={toY(yv)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(yv) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={11}>
            {formatScientificText(fmtNum(yv, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={zeroY} x2={width - padR + 8} y2={zeroY} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 8} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      {rects.slice(0, visible).map((r, i) => {
        const yTop = toY(Math.max(0, r.y));
        const yBot = toY(Math.min(0, r.y));
        return (
          <rect
            key={`rs-${i}`}
            x={toX(r.x0)}
            y={yTop}
            width={Math.max(1, toX(r.x0 + dx) - toX(r.x0))}
            height={Math.max(0, yBot - yTop)}
            fill={r.y >= 0 ? t.colors.accent : t.colors.highlight}
            fillOpacity={0.28}
            stroke={r.y >= 0 ? t.colors.accent : t.colors.highlight}
            strokeWidth={count > 40 ? 0.5 : 1.4}
          />
        );
      })}
      <path d={curve} fill="none" stroke={t.colors.textPrimary} strokeWidth={2.6} strokeLinecap="round" />
      <text x={toX(a)} y={height - padB + 18} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11.5} fontFamily={t.fonts.mono}>
        {fmtNum(a)}
      </text>
      <text x={toX(b)} y={height - padB + 18} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11.5} fontFamily={t.fonts.mono}>
        {fmtNum(b)}
      </text>
      <SvgMathLabel
        x={width - padR}
        y={height - 16}
        text={
          typeof exactValue === 'number'
            ? `S_{${count}} \\approx ${fmtNum(sum, 3)},\\; \\int_{${fmtNum(a, 1)}}^{${fmtNum(b, 1)}} f(x)\\,dx = ${fmtNum(exactValue, 3)}`
            : `S_{${count}} \\approx ${fmtNum(sum, 4)}`
        }
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.colors.textPrimary}
        fontSize={12.5}
        fontWeight={700}
        latexMode={latexMode}
      />
    </SvgFrame>
  );
};
