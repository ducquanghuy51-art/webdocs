import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { formatElectronConfigLatex } from '../shared/electron-config-latex.js';
import type { BohrAtomViewProps } from './types.js';

/**
 * Pure SVG Bohr atomic shell diagram with deterministic electron placement.
 */
export const BohrAtomView: FC<BohrAtomViewProps> = ({
  symbol,
  atomicNumber,
  shells,
  condensedNotation,
  theme,
  edition,
  progress,
  width = 360,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const topPad = title ? 40 : 14;
  const bottomPad = condensedNotation ? 30 : 14;
  const cx = width / 2;
  const cy = topPad + (height - topPad - bottomPad) / 2;
  const maxR = Math.min(width - 40, height - topPad - bottomPad - 18) / 2;
  const minR = 38;
  const shellCount = Math.max(1, shells.length);
  const stepR = shellCount > 1 ? (maxR - minR) / (shellCount - 1) : 0;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel={`Bohr atom ${symbol}`}
      className={className}
    >
      <circle cx={cx} cy={cy} r={24} fill={t.colors.accent} />
      <text x={cx} y={cy - 2} textAnchor="middle" dominantBaseline="middle" fill={t.colors.textOnAccent} fontSize={15} fontWeight={700}>
        {symbol}
      </text>
      <text x={cx} y={cy + 13} textAnchor="middle" fill={t.colors.textOnAccent} fontSize={9.5} fontWeight={600}>
        Z={atomicNumber}
      </text>

      {shells.map((electrons, sIdx) => {
        const r = minR + sIdx * stepR;
        const visibleElectrons = Math.round(electrons * p);
        return (
          <g key={`shell-${sIdx}`}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={t.colors.grid} strokeWidth={1.6} />
            {Array.from({ length: visibleElectrons }, (_, eIdx) => {
              const angle = (2 * Math.PI * eIdx) / Math.max(1, electrons) - Math.PI / 2;
              const ex = cx + Math.cos(angle) * r;
              const ey = cy + Math.sin(angle) * r;
              return (
                <circle
                  key={`e-${sIdx}-${eIdx}`}
                  cx={ex}
                  cy={ey}
                  r={4.5}
                  fill={t.colors.highlight}
                  stroke={t.colors.background}
                  strokeWidth={1.2}
                />
              );
            })}
          </g>
        );
      })}

      {condensedNotation ? (
        <SvgMathLabel
          x={cx}
          y={height - 16}
          text={formatElectronConfigLatex(condensedNotation)}
          fill={t.colors.textSecondary}
          fontSize={12.5}
          fontWeight={600}
          dominantBaseline="middle"
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
};
