import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { VectorField2DViewProps } from './types.js';

/** Trường vector 2D lấy mẫu trên lưới; độ dài mũi tên chuẩn hóa, màu theo độ lớn. */
export const VectorField2DView: FC<VectorField2DViewProps> = ({
  field,
  xMin = -3,
  xMax = 3,
  yMin = -3,
  yMax = 3,
  density = 11,
  theme,
  edition,
  progress,
  width = 480,
  height = 400,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padL = 36;
  const padR = 32;
  const padT = title ? 54 : 36;
  const padB = 34;
  const nx = Math.max(3, Math.min(30, Math.round(density)));
  const ny = Math.max(3, Math.min(30, Math.round((density * (yMax - yMin)) / (xMax - xMin || 1))));
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin || 1)) * (width - padL - padR);
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin || 1)) * (height - padT - padB);
  const cells: { x: number; y: number; fx: number; fy: number; m: number }[] = [];
  for (let i = 0; i < nx; i += 1) {
    for (let j = 0; j < ny; j += 1) {
      const x = xMin + ((xMax - xMin) * (i + 0.5)) / nx;
      const y = yMin + ((yMax - yMin) * (j + 0.5)) / ny;
      const [fx, fy] = field(x, y);
      cells.push({ x, y, fx, fy, m: Math.hypot(fx, fy) });
    }
  }
  const maxM = Math.max(0.0001, ...cells.map((c) => c.m));
  const cellPx = Math.min((width - padL - padR) / nx, (height - padT - padB) / ny);
  const len = cellPx * 0.8;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="2D vector field" className={className}>
      <rect x={padL} y={padT} width={width - padL - padR} height={height - padT - padB} fill={t.colors.surface} stroke={t.colors.grid} strokeWidth={1} rx={6} />
      {xMin <= 0 && xMax >= 0 ? (
        <line x1={toX(0)} y1={padT} x2={toX(0)} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.3} opacity={0.55} />
      ) : null}
      {yMin <= 0 && yMax >= 0 ? (
        <line x1={padL} y1={toY(0)} x2={width - padR} y2={toY(0)} stroke={t.colors.axis} strokeWidth={1.3} opacity={0.55} />
      ) : null}
      <SvgMathLabel
        x={width - padR}
        y={padT - 14}
        text={'\\vec{F}(x, y)'}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.colors.accent}
        fontSize={12.5}
        fontWeight={700}
        latexMode={latexMode}
        haloColor={t.colors.background}
      />
      <text x={padL} y={height - 12} fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>{formatScientificText(`${xMin}`)}</text>
      <text x={width - padR} y={height - 12} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>{formatScientificText(`${xMax}`)}</text>
      <text x={padL - 8} y={padT + 8} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>{formatScientificText(`${yMax}`)}</text>
      <text x={padL - 8} y={height - padB} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>{formatScientificText(`${yMin}`)}</text>
      {cells.map((c, i) => {
        if (c.m < 1e-9) return <circle key={`vf-${i}`} cx={toX(c.x)} cy={toY(c.y)} r={2} fill={t.colors.textSecondary} />;
        const ux = c.fx / c.m;
        const uy = -c.fy / c.m;
        const L = len * p;
        const x0 = toX(c.x) - (ux * L) / 2;
        const y0 = toY(c.y) - (uy * L) / 2;
        const x1 = x0 + ux * L;
        const y1 = y0 + uy * L;
        const hx = ux * 5;
        const hy = uy * 5;
        const color = c.m / maxM > 0.66 ? t.colors.highlight : c.m / maxM > 0.33 ? t.colors.accent : t.colors.secondary;
        return (
          <g key={`vf-${i}`} stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none">
            <line x1={x0} y1={y0} x2={x1} y2={y1} />
            <path d={`M ${x1 - hx - uy * 3} ${y1 - hy + ux * 3} L ${x1} ${y1} L ${x1 - hx + uy * 3} ${y1 - hy - ux * 3}`} />
          </g>
        );
      })}
    </SvgFrame>
  );
};
