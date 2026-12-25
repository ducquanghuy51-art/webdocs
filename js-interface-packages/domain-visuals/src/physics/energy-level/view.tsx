import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { EnergyLevelViewProps } from './types.js';

/**
 * Pure SVG quantized energy level diagram with optional transition arrows.
 */
export const EnergyLevelView: FC<EnergyLevelViewProps> = ({
  levels,
  transitions = [],
  theme,
  edition,
  progress,
  width = 480,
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
  const arrowId = `${idPrefix ?? 'el'}-arrow-${reactId}`;

  const padTop = title ? 48 : 28;
  const padBottom = 28;
  const lineLeft = 104;
  const lineRight = width - 96;

  const energies = levels.map((l) => l.energyEv);
  const minE = energies.length ? Math.min(...energies) : -13.6;
  const maxE = energies.length ? Math.max(...energies) : 0;
  const span = maxE - minE || 1;
  const toY = (e: number) =>
    padTop + ((maxE - e) / span) * Math.max(60, height - padTop - padBottom);

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Energy level diagram"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {levels.map((lvl, idx) => {
        const y = toY(lvl.energyEv);
        return (
          <g key={`lvl-${idx}`}>
            <line x1={lineLeft} y1={y} x2={lineRight} y2={y} stroke={t.colors.accent} strokeWidth={2.4} strokeLinecap="round" />
            <SvgMathLabel
              x={lineLeft - 12}
              y={y}
              text={lvl.label}
              textAnchor="end"
              dominantBaseline="middle"
              fill={t.colors.textPrimary}
              fontSize={12.5}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={t.colors.background}
            />
            <text x={lineRight + 12} y={y + 4} textAnchor="start" fill={t.colors.textSecondary} fontSize={12} fontFamily={t.fonts.mono}>
              {formatScientificText(`${lvl.energyEv} eV`)}
            </text>
          </g>
        );
      })}

      {transitions.map((tr, idx) => {
        const from = levels[tr.fromIndex];
        const to = levels[tr.toIndex];
        if (!from || !to) return null;
        const x = lineLeft + ((idx + 1) / (transitions.length + 1)) * (lineRight - lineLeft);
        const y1Raw = toY(from.energyEv);
        const y2Raw = toY(to.energyEv);
        const goingDown = y2Raw > y1Raw;
        const y1 = y1Raw + (goingDown ? 3 : -3);
        const y2 = y2Raw + (goingDown ? -3 : 3);
        const curY2 = y1 + (y2 - y1) * p;
        const color = goingDown ? t.colors.highlight : t.colors.secondary;
        return (
          <g key={`tr-${idx}`}>
            <line x1={x} y1={y1} x2={x} y2={curY2} stroke={color} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
            {tr.label && p > 0.3 ? (
              <SvgMathLabel
                x={x + 10}
                y={(y1 + curY2) / 2}
                text={tr.label}
                textAnchor="start"
                dominantBaseline="middle"
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                latexMode={latexMode}
                haloColor={t.colors.background}
              />
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};
