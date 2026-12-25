import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { formatElectronConfigLatex } from '../shared/electron-config-latex.js';
import type { OrbitalBoxViewProps } from './types.js';

/**
 * Pure SVG orbital box (spin-arrow) electron configuration diagram.
 */
export const OrbitalBoxView: FC<OrbitalBoxViewProps> = ({
  orbitals,
  theme,
  edition,
  progress,
  width = 580,
  height = 170,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const boxSize = 32;
  const gap = 4;
  const groupGap = 20;
  const startY = title ? 62 : 44;
  let cursorX = 24;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Orbital box diagram"
      className={className}
    >
      {orbitals.map((orb, oIdx) => {
        const groupX = cursorX;
        const groupW = orb.boxes.length * boxSize + Math.max(0, orb.boxes.length - 1) * gap;
        cursorX += groupW + groupGap;
        const visibleRatio = Math.min(1, Math.max(0, p * orbitals.length - oIdx));

        return (
          <g key={`orb-${oIdx}`} opacity={0.25 + 0.75 * visibleRatio}>
            {orb.boxes.map((spin, bIdx) => {
              const bx = groupX + bIdx * (boxSize + gap);
              const cy = startY + boxSize / 2;
              const upX = spin === 'both' ? bx + 11 : bx + boxSize / 2;
              const dnX = spin === 'both' ? bx + 21 : bx + boxSize / 2;
              return (
                <g key={`box-${oIdx}-${bIdx}`}>
                  <rect
                    x={bx}
                    y={startY}
                    width={boxSize}
                    height={boxSize}
                    rx={4}
                    fill={t.colors.surface}
                    stroke={t.colors.axis}
                    strokeWidth={1.6}
                  />
                  {/* IUPAC half-harpoon SVG spin arrows */}
                  {spin === 'up' || spin === 'both' ? (
                    <path
                      d={`M ${upX} ${cy + 9} L ${upX} ${cy - 9} L ${upX + 4} ${cy - 4}`}
                      fill="none"
                      stroke={t.colors.accent}
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : null}
                  {spin === 'down' || spin === 'both' ? (
                    <path
                      d={`M ${dnX} ${cy - 9} L ${dnX} ${cy + 9} L ${dnX - 4} ${cy + 4}`}
                      fill="none"
                      stroke={t.colors.secondary}
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : null}
                </g>
              );
            })}
            <SvgMathLabel
              x={groupX + groupW / 2}
              y={startY + boxSize + 19}
              text={formatElectronConfigLatex(orb.subshell)}
              fill={t.colors.textSecondary}
              fontSize={12.5}
              fontWeight={600}
              dominantBaseline="middle"
              latexMode={latexMode}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};
