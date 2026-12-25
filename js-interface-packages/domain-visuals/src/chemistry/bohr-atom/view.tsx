import type { FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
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
  tokens: tokenOverrides,
  progress,
  width = 360,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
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
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel={`Bohr atom ${symbol}`}
      className={className}
      medium={medium}
    >
      <circle cx={cx} cy={cy} r={24} fill={t.primary} />
      <text x={cx} y={cy - 2} textAnchor="middle" dominantBaseline="middle" fill={t.canvas} fontSize={15} fontWeight={700}>
        {symbol}
      </text>
      <text x={cx} y={cy + 13} textAnchor="middle" fill={t.canvas} fontSize={9.5} fontWeight={600}>
        Z={atomicNumber}
      </text>

      {shells.map((electrons, sIdx) => {
        const r = minR + sIdx * stepR;
        const visibleElectrons = Math.round(electrons * p);
        return (
          <g key={`shell-${sIdx}`}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={t.grid} strokeWidth={1.6} />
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
                  fill={t.accent}
                  stroke={t.canvas}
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
          fill={t.muted}
          fontSize={12.5}
          fontWeight={600}
          dominantBaseline="middle"
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
};
