import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { SummaryStatsPanelViewProps } from './types.js';

/** Bảng chỉ số thống kê mô tả (n, trung bình, độ lệch chuẩn, ...) dạng lưới thẻ. */
export const SummaryStatsPanelView: FC<SummaryStatsPanelViewProps> = ({
  stats,
  columns = 3,
  subtitle,
  theme,
  edition,
  progress,
  width = 560,
  height,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const cols = Math.max(1, Math.min(columns, stats.length || 1));
  const rows = Math.ceil(stats.length / cols);
  const padX = 20;
  const gap = 12;
  const padT = (title ? 46 : 20) + (subtitle ? 18 : 0);
  const cellH = 74;
  const h = height ?? padT + rows * (cellH + gap) + 8;
  const cellW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const palette = t.colors.series;

  return (
    <SvgFrame theme={t} width={width} height={h} title={title} ariaLabel="Summary statistics panel" className={className}>
      {subtitle ? (
        <text x={padX} y={title ? 44 : 24} fill={t.colors.textSecondary} fontSize={12}>
          {subtitle}
        </text>
      ) : null}
      {stats.map((s, i) => {
        const x = padX + (i % cols) * (cellW + gap);
        const y = padT + Math.floor(i / cols) * (cellH + gap);
        const color = palette[i % palette.length];
        const stagger = Math.max(0, Math.min(1, p * (stats.length + 1) - i));
        const hasTex = /[\\^_{}]/.test(s.label);
        return (
          <g key={`ss-${i}`} opacity={stagger}>
            <rect x={x} y={y} width={cellW} height={cellH} rx={8} fill={t.colors.surface} stroke={t.colors.grid} strokeWidth={0.9} />
            <rect x={x} y={y + 12} width={3.5} height={cellH - 24} rx={2} fill={color} />
            {hasTex ? (
              <SvgMathLabel x={x + 16} y={y + 21} text={s.label} textAnchor="start" dominantBaseline="middle" fill={t.colors.textSecondary} fontSize={11.5} fontWeight={600} latexMode={latexMode} />
            ) : (
              <text x={x + 16} y={y + 24} fill={t.colors.textSecondary} fontSize={11.5}>
                {s.label}
              </text>
            )}
            <text x={x + 16} y={y + 54} fill={t.colors.textPrimary} fontSize={23} fontWeight={700} fontFamily={t.fonts.mono} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatScientificText(typeof s.value === 'number' ? fmtNum(s.value, 3) : String(s.value))}
              {s.unit ? (
                <tspan fill={t.colors.textSecondary} fontSize={12} dx={4}>
                  {s.unit}
                </tspan>
              ) : null}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};
