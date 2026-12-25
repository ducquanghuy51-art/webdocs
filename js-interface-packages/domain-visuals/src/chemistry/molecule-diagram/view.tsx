import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { trimEndpoint } from '../../geometry-utils.js';
import type { MoleculeDiagramViewProps } from './types.js';

/**
 * Pure SVG 2D structural molecule diagram with single, double, and triple bonds.
 */
export const MoleculeDiagramView: FC<MoleculeDiagramViewProps> = ({
  atoms,
  bonds,
  theme,
  edition,
  progress,
  width = 480,
  height = 280,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const byId = new Map(atoms.map((a) => [a.id, a]));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Molecule diagram"
      className={className}
    >
      {bonds.map((bond, idx) => {
        const a = byId.get(bond.from);
        const b = byId.get(bond.to);
        if (!a || !b) return null;
        const order = bond.order ?? 1;
        const seg = trimEndpoint(a, b, 19, 19);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const offsets = order === 1 ? [0] : order === 2 ? [-3.5, 3.5] : [-5, 0, 5];
        return (
          <g key={`mb-${idx}`} opacity={p}>
            {offsets.map((off, oIdx) => (
              <line
                key={`mbl-${idx}-${oIdx}`}
                x1={seg.start.x + nx * off}
                y1={seg.start.y + ny * off}
                x2={seg.end.x + nx * off}
                y2={seg.end.y + ny * off}
                stroke={t.colors.axis}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}
      {atoms.map((atom) => (
        <g key={`ma-${atom.id}`}>
          <circle
            cx={atom.x}
            cy={atom.y}
            r={18}
            fill={atom.highlight ? t.colors.highlight : t.colors.surface}
            stroke={atom.highlight ? t.colors.highlight : t.colors.accent}
            strokeWidth={2}
          />
          <SvgMathLabel
            x={atom.x}
            y={atom.y}
            text={atom.element}
            fill={atom.highlight ? t.colors.textOnAccent : t.colors.textPrimary}
            fontSize={13.5}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
          />
          {atom.charge ? (
            <SvgMathLabel
              x={atom.x + 15}
              y={atom.y - 14}
              text={`{}^{${atom.charge}}`}
              fill={t.colors.accent}
              fontSize={11}
              fontWeight={700}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.colors.background}
            />
          ) : null}
        </g>
      ))}
    </SvgFrame>
  );
};
