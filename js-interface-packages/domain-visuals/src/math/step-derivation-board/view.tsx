import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { StepDerivationBoardViewProps } from './types.js';

/** Bảng biến đổi từng bước: mỗi dòng gồm biểu thức và lý do biến đổi, lộ dần theo progress. */
export const StepDerivationBoardView: FC<StepDerivationBoardViewProps> = ({
  steps,
  activeStep,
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
  const padT = title ? 50 : 20;
  const rowH = 60;
  const cardH = rowH - 8;
  const h = height ?? padT + steps.length * rowH + 14;
  const shown = p * steps.length;
  const current = activeStep ?? Math.max(0, Math.min(steps.length - 1, Math.ceil(shown) - 1));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={h}
      title={title}
      ariaLabel="Step derivation board"
      className={className}
    >
      {steps.length > 1 ? (
        <line
          x1={38}
          y1={padT + cardH / 2}
          x2={38}
          y2={padT + (steps.length - 1) * rowH + cardH / 2}
          stroke={t.colors.grid}
          strokeWidth={2}
        />
      ) : null}
      {steps.map((s, i) => {
        const y = padT + i * rowH;
        const op = Math.max(0, Math.min(1, shown - i));
        const active = i === current;
        return (
          <g key={`sd-${i}`} opacity={op}>
            <rect
              x={16}
              y={y}
              width={width - 32}
              height={cardH}
              rx={10}
              fill={active ? t.colors.accent : t.colors.surface}
              fillOpacity={active ? 0.09 : 1}
              stroke={active ? t.colors.accent : t.colors.grid}
              strokeWidth={active ? 1.5 : 1}
            />
            {active ? (
              <rect
                x={16}
                y={y + 8}
                width={3.5}
                height={cardH - 16}
                rx={2}
                fill={t.colors.accent}
              />
            ) : null}
            <circle
              cx={38}
              cy={y + cardH / 2}
              r={11.5}
              fill={active ? t.colors.accent : t.colors.surface}
              stroke={active ? t.colors.accent : t.colors.textSecondary}
              strokeWidth={1.6}
            />
            <text
              x={38}
              y={y + cardH / 2 + 4}
              textAnchor="middle"
              fill={active ? t.colors.textOnAccent : t.colors.textSecondary}
              fontSize={12}
              fontWeight={800}
            >
              {i + 1}
            </text>
            <SvgMathLabel
              x={66}
              y={y + (s.reason ? 21 : cardH / 2)}
              text={s.expression}
              fill={t.colors.textPrimary}
              fontSize={15}
              fontWeight={600}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              boxWidth={width - 104}
              boxHeight={32}
            />
            {s.reason ? (
              <text x={66} y={y + 42} fill={t.colors.textSecondary} fontSize={11.5} fontWeight={500}>
                {formatScientificText(s.reason)}
              </text>
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};
