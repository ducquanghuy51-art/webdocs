import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgFrame } from '../../svg-frame.js';
import type { PeriodicTableHighlightViewProps } from './types.js';

const PERIODIC_SYMBOLS: Readonly<Record<string, string>> = {
  '1-1': 'H', '1-18': 'He',
  '2-1': 'Li', '2-2': 'Be', '2-13': 'B', '2-14': 'C', '2-15': 'N', '2-16': 'O', '2-17': 'F', '2-18': 'Ne',
  '3-1': 'Na', '3-2': 'Mg', '3-13': 'Al', '3-14': 'Si', '3-15': 'P', '3-16': 'S', '3-17': 'Cl', '3-18': 'Ar',
  '4-1': 'K', '4-2': 'Ca', '4-3': 'Sc', '4-4': 'Ti', '4-5': 'V', '4-6': 'Cr', '4-7': 'Mn', '4-8': 'Fe', '4-9': 'Co',
  '4-10': 'Ni', '4-11': 'Cu', '4-12': 'Zn', '4-13': 'Ga', '4-14': 'Ge', '4-15': 'As', '4-16': 'Se', '4-17': 'Br', '4-18': 'Kr',
  '5-1': 'Rb', '5-2': 'Sr', '5-3': 'Y', '5-4': 'Zr', '5-5': 'Nb', '5-6': 'Mo', '5-7': 'Tc', '5-8': 'Ru', '5-9': 'Rh',
  '5-10': 'Pd', '5-11': 'Ag', '5-12': 'Cd', '5-13': 'In', '5-14': 'Sn', '5-15': 'Sb', '5-16': 'Te', '5-17': 'I', '5-18': 'Xe',
  '6-1': 'Cs', '6-2': 'Ba', '6-3': 'La*', '6-4': 'Hf', '6-5': 'Ta', '6-6': 'W', '6-7': 'Re', '6-8': 'Os', '6-9': 'Ir',
  '6-10': 'Pt', '6-11': 'Au', '6-12': 'Hg', '6-13': 'Tl', '6-14': 'Pb', '6-15': 'Bi', '6-16': 'Po', '6-17': 'At', '6-18': 'Rn',
  '7-1': 'Fr', '7-2': 'Ra', '7-3': 'Ac*', '7-4': 'Rf', '7-5': 'Db', '7-6': 'Sg', '7-7': 'Bh', '7-8': 'Hs', '7-9': 'Mt',
  '7-10': 'Ds', '7-11': 'Rg', '7-12': 'Cn', '7-13': 'Nh', '7-14': 'Fl', '7-15': 'Mc', '7-16': 'Lv', '7-17': 'Ts', '7-18': 'Og',
};

/**
 * Pure SVG compact periodic table highlight grid (18 groups x 7 periods).
 */
export const PeriodicTableHighlightView: FC<PeriodicTableHighlightViewProps> = ({
  highlighted,
  theme,
  edition,
  progress,
  width = 640,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padX = 20;
  const padY = title ? 42 : 20;
  const cellW = (width - padX * 2) / 18;
  const cellH = (height - padY - 30) / 7;
  const map = new Map(highlighted.map((el) => [`${el.period}-${el.group}`, el]));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Periodic table highlight"
      className={className}
    >
      {Array.from({ length: 7 }, (_, rIdx) =>
        Array.from({ length: 18 }, (_, cIdx) => {
          const period = rIdx + 1;
          const group = cIdx + 1;
          if (period === 1 && group > 1 && group < 18) return null;
          if ((period === 2 || period === 3) && group > 2 && group < 13) return null;
          const key = `${period}-${group}`;
          const item = map.get(key);
          const sym = item?.symbol ?? PERIODIC_SYMBOLS[key] ?? '';
          const x = padX + cIdx * cellW;
          const y = padY + rIdx * cellH;
          return (
            <g key={`pt-${key}`} opacity={item ? 0.35 + 0.65 * p : 0.78}>
              <rect
                x={x + 1}
                y={y + 1}
                width={cellW - 2}
                height={cellH - 2}
                rx={3}
                fill={item ? t.colors.accent : t.colors.surface}
                stroke={item ? t.colors.accent : t.colors.grid}
                strokeWidth={item ? 1.4 : 0.9}
              />
              {item ? (
                <text x={x + 4} y={y + 10} fill={t.colors.textOnAccent} fontSize={7} fontWeight={600} opacity={0.85}>
                  {item.atomicNumber}
                </text>
              ) : null}
              <text
                x={x + cellW / 2}
                y={y + cellH / 2 + (item ? 5 : 3.5)}
                textAnchor="middle"
                fill={item ? t.colors.textOnAccent : t.colors.textSecondary}
                fontSize={item ? 10 : 8.5}
                fontWeight={item ? 700 : 500}
              >
                {sym}
              </text>
            </g>
          );
        }),
      )}
      <text x={padX} y={height - 10} fill={t.colors.textSecondary} fontSize={10.5} fontStyle="italic">
        *f-block: Lanthanides (57–71) · Actinides (89–103)
      </text>
    </SvgFrame>
  );
};
