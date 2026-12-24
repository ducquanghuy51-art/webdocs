import { useId, type FC } from 'react';
import {
  clampProgress,
  resolveVisualTokens,
  type DomainVisualBaseProps,
} from '../theme.js';
import { SvgMathLabel } from '../math-label.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { formatScientificText, trimEndpoint } from '../geometry-utils.js';

function formatElectronConfigLatex(raw: string): string {
  return raw.replace(/(\d)([spdf])(\d+)/gi, (_m, n, orb, exp) => `${n}\\mathrm{${orb.toLowerCase()}}^{${exp}}`);
}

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

export interface BohrAtomViewProps extends DomainVisualBaseProps {
  readonly symbol: string;
  readonly atomicNumber: number;
  readonly shells: readonly number[];
  readonly condensedNotation?: string;
}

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

export interface OrbitalBoxItem {
  readonly subshell: string;
  readonly boxes: readonly ('up' | 'down' | 'both' | 'empty')[];
}

export interface OrbitalBoxViewProps extends DomainVisualBaseProps {
  readonly orbitals: readonly OrbitalBoxItem[];
}

/**
 * Pure SVG orbital box (spin-arrow) electron configuration diagram.
 */
export const OrbitalBoxView: FC<OrbitalBoxViewProps> = ({
  orbitals,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 580,
  height = 170,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const boxSize = 32;
  const gap = 4;
  const groupGap = 20;
  const startY = title ? 62 : 44;
  let cursorX = 24;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Orbital box diagram"
      className={className}
      medium={medium}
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
                    fill={t.surface}
                    stroke={t.axis}
                    strokeWidth={1.6}
                  />
                  {/* IUPAC half-harpoon SVG spin arrows */}
                  {spin === 'up' || spin === 'both' ? (
                    <path
                      d={`M ${upX} ${cy + 9} L ${upX} ${cy - 9} L ${upX + 4} ${cy - 4}`}
                      fill="none"
                      stroke={t.primary}
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : null}
                  {spin === 'down' || spin === 'both' ? (
                    <path
                      d={`M ${dnX} ${cy - 9} L ${dnX} ${cy + 9} L ${dnX - 4} ${cy + 4}`}
                      fill="none"
                      stroke={t.secondary}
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
              fill={t.muted}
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

export interface EnergyProfileViewProps extends DomainVisualBaseProps {
  readonly reactantsEnergy: number;
  readonly activationEnergy: number;
  readonly productsEnergy: number;
  readonly reactantsLabel?: string;
  readonly productsLabel?: string;
  readonly deltaHLabel?: string;
}

/**
 * Pure SVG reaction coordinate energy profile (activation energy & delta H).
 */
export const EnergyProfileView: FC<EnergyProfileViewProps> = ({
  reactantsEnergy,
  activationEnergy,
  productsEnergy,
  reactantsLabel = 'Chất đầu',
  productsLabel = 'Sản phẩm',
  deltaHLabel,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 520,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ep'}-arrow-${reactId}`;

  const padL = 56;
  const padR = 32;
  const padT = title ? 52 : 34;
  const padB = 48;
  const peakEnergy = Math.max(reactantsEnergy, productsEnergy) + Math.max(1, activationEnergy);
  const minE = Math.min(reactantsEnergy, productsEnergy) - 18;
  const maxE = peakEnergy + 14;
  const span = maxE - minE || 1;
  const toY = (e: number) => padT + ((maxE - e) / span) * (height - padT - padB);

  const plotW = width - padL - padR;
  const x0 = padL;
  const x1 = padL + plotW * 0.24;
  const xPeak = padL + plotW * 0.48;
  const x2 = padL + plotW * 0.70;
  const x3 = width - padR;

  const yR = toY(reactantsEnergy);
  const yPeak = toY(peakEnergy);
  const yP = toY(productsEnergy);
  const deltaH = productsEnergy - reactantsEnergy;
  const resolvedDeltaH = deltaHLabel ?? `\\Delta H = ${deltaH >= 0 ? '+' : ''}${deltaH}`;

  const pathD = `M ${x0} ${yR} L ${x1} ${yR} C ${x1 + 38} ${yR}, ${xPeak - 44} ${yPeak}, ${xPeak} ${yPeak} C ${xPeak + 44} ${yPeak}, ${x2 - 38} ${yP}, ${x2} ${yP} L ${x3} ${yP}`;
  const dhArrowX = x2 + (x3 - x2) * 0.36;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Reaction energy profile"
      className={className}
      medium={medium}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {/* Axes with arrowheads */}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.axis} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 8} y2={height - padB} stroke={t.axis} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={padL - 22} y={padT + 2} text="E" fill={t.muted} fontSize={13} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />

      {/* Horizontal dashed reference guides */}
      <line x1={x1} y1={yR} x2={x3} y2={yR} stroke={t.muted} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.7} />
      <line x1={xPeak - 36} y1={yPeak} x2={xPeak + 36} y2={yPeak} stroke={t.accent} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.75 * p} />

      {/* Reaction coordinate curve */}
      <path
        d={pathD}
        fill="none"
        stroke={t.primary}
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 * (1 - p)}
      />

      {/* Transition state apex dot */}
      {p > 0.45 ? (
        <g>
          <circle cx={xPeak} cy={yPeak} r={4} fill={t.accent} stroke={t.canvas} strokeWidth={1.5} />
          <SvgMathLabel x={xPeak} y={yPeak - 16} text={'\\ddagger'} fill={t.accent} fontSize={14} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
        </g>
      ) : null}

      {/* Ea double-headed measurement arrow */}
      {p > 0.4 ? (
        <g opacity={p}>
          <line
            x1={xPeak}
            y1={yR - 3}
            x2={xPeak}
            y2={yPeak + 5}
            stroke={t.accent}
            strokeWidth={1.8}
            markerStart={`url(#${arrowId})`}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel
            x={xPeak + 10}
            y={(yR + yPeak) / 2 + 12}
            text={`E_a = ${activationEnergy}`}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.accent}
            fontSize={12.5}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}

      {/* ΔH measurement arrow */}
      {Math.abs(yP - yR) > 10 && p > 0.6 ? (
        <g opacity={p}>
          <line
            x1={dhArrowX}
            y1={yR + (yP > yR ? 3 : -3)}
            x2={dhArrowX}
            y2={yP + (yP > yR ? -3 : 3)}
            stroke={t.secondary}
            strokeWidth={2}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel
            x={dhArrowX + 8}
            y={(yR + yP) / 2}
            text={resolvedDeltaH}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.secondary}
            fontSize={12}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}

      {/* Reactants & Products labels */}
      <SvgMathLabel x={(x0 + x1) / 2} y={yR - 14} text={reactantsLabel} fill={t.ink} fontSize={12} fontWeight={600} dominantBaseline="middle" latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(reactantsLabel) ? latexMode : 'none'} haloColor={t.canvas} />
      <SvgMathLabel x={(x2 + x3) / 2} y={yP + 16} text={productsLabel} fill={t.ink} fontSize={12} fontWeight={600} dominantBaseline="middle" latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(productsLabel) ? latexMode : 'none'} haloColor={t.canvas} />

      <text x={(padL + width - padR) / 2} y={height - 14} textAnchor="middle" fill={t.muted} fontSize={12}>
        Tiến trình phản ứng
      </text>
    </SvgFrame>
  );
};

export interface PeriodicHighlightElement {
  readonly symbol: string;
  readonly atomicNumber: number;
  readonly group: number;
  readonly period: number;
  readonly label?: string;
}

export interface PeriodicTableHighlightViewProps extends DomainVisualBaseProps {
  readonly highlighted: readonly PeriodicHighlightElement[];
}

/**
 * Pure SVG compact periodic table highlight grid (18 groups x 7 periods).
 */
export const PeriodicTableHighlightView: FC<PeriodicTableHighlightViewProps> = ({
  highlighted,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 640,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const padX = 20;
  const padY = title ? 42 : 20;
  const cellW = (width - padX * 2) / 18;
  const cellH = (height - padY - 30) / 7;
  const map = new Map(highlighted.map((el) => [`${el.period}-${el.group}`, el]));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Periodic table highlight"
      className={className}
      medium={medium}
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
                fill={item ? t.primary : t.surface}
                stroke={item ? t.primary : t.grid}
                strokeWidth={item ? 1.4 : 0.9}
              />
              {item ? (
                <text x={x + 4} y={y + 10} fill={t.canvas} fontSize={7} fontWeight={600} opacity={0.85}>
                  {item.atomicNumber}
                </text>
              ) : null}
              <text
                x={x + cellW / 2}
                y={y + cellH / 2 + (item ? 5 : 3.5)}
                textAnchor="middle"
                fill={item ? t.canvas : t.muted}
                fontSize={item ? 10 : 8.5}
                fontWeight={item ? 700 : 500}
              >
                {sym}
              </text>
            </g>
          );
        }),
      )}
      <text x={padX} y={height - 10} fill={t.muted} fontSize={10.5} fontStyle="italic">
        *f-block: Lanthanides (57–71) · Actinides (89–103)
      </text>
    </SvgFrame>
  );
};

export interface MoleculeAtomNode {
  readonly id: string;
  readonly element: string;
  readonly x: number;
  readonly y: number;
  readonly charge?: string;
  readonly highlight?: boolean;
}

export interface MoleculeBondEdge {
  readonly from: string;
  readonly to: string;
  readonly order?: 1 | 2 | 3;
}

export interface MoleculeDiagramViewProps extends DomainVisualBaseProps {
  readonly atoms: readonly MoleculeAtomNode[];
  readonly bonds: readonly MoleculeBondEdge[];
}

/**
 * Pure SVG 2D structural molecule diagram with single, double, and triple bonds.
 */
export const MoleculeDiagramView: FC<MoleculeDiagramViewProps> = ({
  atoms,
  bonds,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 480,
  height = 280,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const byId = new Map(atoms.map((a) => [a.id, a]));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Molecule diagram"
      className={className}
      medium={medium}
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
                stroke={t.axis}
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
            fill={atom.highlight ? t.accent : t.surface}
            stroke={atom.highlight ? t.accent : t.primary}
            strokeWidth={2}
          />
          <SvgMathLabel
            x={atom.x}
            y={atom.y}
            text={atom.element}
            fill={atom.highlight ? t.canvas : t.ink}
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
              fill={t.primary}
              fontSize={11}
              fontWeight={700}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.canvas}
            />
          ) : null}
        </g>
      ))}
    </SvgFrame>
  );
};

export interface TitrationPoint {
  readonly volumeMl: number;
  readonly ph: number;
}

export interface TitrationBenchViewProps extends DomainVisualBaseProps {
  readonly points: readonly TitrationPoint[];
  readonly equivalencePoint?: { readonly volumeMl: number; readonly ph: number; readonly label?: string };
}

/**
 * Pure SVG acid-base titration pH curve with equivalence point marker.
 */
export const TitrationBenchView: FC<TitrationBenchViewProps> = ({
  points,
  equivalencePoint,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 520,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'tb'}-arrow-${reactId}`;
  const padL = 50;
  const padR = 30;
  const padT = title ? 48 : 30;
  const padB = 42;
  const maxV = Math.max(10, ...points.map((pt) => pt.volumeMl));
  const toX = (v: number) => padL + (v / maxV) * (width - padL - padR);
  const toY = (ph: number) => padT + ((14 - ph) / 14) * (height - padT - padB);
  const count = Math.max(1, Math.round(points.length * p));
  const d = points
    .slice(0, count)
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.volumeMl).toFixed(1)} ${toY(pt.ph).toFixed(1)}`)
    .join(' ');

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Titration curve"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      {[0, 7, 14].map((ph) => (
        <g key={`ph-${ph}`}>
          <line
            x1={padL}
            y1={toY(ph)}
            x2={width - padR}
            y2={toY(ph)}
            stroke={ph === 7 ? t.muted : t.grid}
            strokeWidth={ph === 7 ? 1.2 : 1}
            strokeDasharray={ph === 7 ? '4 4' : '2 3'}
          />
          <text x={padL - 8} y={toY(ph) + 4} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>
            {ph}
          </text>
        </g>
      ))}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <text x={padL - 8} y={padT - 14} textAnchor="end" fill={t.axis} fontSize={11.5} fontWeight={700}>pH</text>
      <text x={(padL + width - padR) / 2} y={height - 12} textAnchor="middle" fill={t.muted} fontSize={11.5}>V (mL)</text>
      {d ? <path d={d} fill="none" stroke={t.primary} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {equivalencePoint && p > 0.3 ? (() => {
        const ex = toX(equivalencePoint.volumeMl);
        const ey = toY(equivalencePoint.ph);
        return (
          <g>
            <line x1={ex} y1={ey} x2={ex} y2={height - padB} stroke={t.accent} strokeWidth={1.2} strokeDasharray="4 3" />
            <line x1={padL} y1={ey} x2={ex} y2={ey} stroke={t.accent} strokeWidth={1.2} strokeDasharray="4 3" />
            <circle cx={ex} cy={ey} r={5.5} fill={t.accent} stroke={t.canvas} strokeWidth={1.6} />
            <text x={ex} y={height - padB + 15} textAnchor="middle" fill={t.accent} fontSize={10.5} fontWeight={700} fontFamily={t.fontMono}>
              {fmtNum(equivalencePoint.volumeMl, 1)}
            </text>
            <SvgMathLabel
              x={ex + 10}
              y={ey - 12}
              text={equivalencePoint.label ?? `\\mathrm{EP}:\\;\\mathrm{pH}=${equivalencePoint.ph}`}
              textAnchor="start"
              dominantBaseline="middle"
              fill={t.accent}
              fontSize={11.5}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={t.canvas}
            />
          </g>
        );
      })() : null}
    </SvgFrame>
  );
};

export interface ElectrochemicalCellViewProps extends DomainVisualBaseProps {
  readonly anodeLabel: string;
  readonly cathodeLabel: string;
  readonly electrolyteLeft?: string;
  readonly electrolyteRight?: string;
  readonly cellPotentialV?: number;
  readonly saltBridgeLabel?: string;
}

/**
 * Pure SVG galvanic electrochemical cell schematic with salt bridge and voltmeter.
 */
export const ElectrochemicalCellView: FC<ElectrochemicalCellViewProps> = ({
  anodeLabel,
  cathodeLabel,
  electrolyteLeft = 'Anode',
  electrolyteRight = 'Cathode',
  cellPotentialV,
  saltBridgeLabel = 'Salt Bridge',
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ecell'}-arrow-${reactId}`;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Electrochemical cell"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.accent} />
        </marker>
      </defs>
      {/* Left & Right beakers with translucent electrolyte solution */}
      <rect x={64} y={142} width={140} height={96} rx={6} fill={t.secondary} fillOpacity={0.14} stroke="none" />
      <rect x={356} y={142} width={140} height={96} rx={6} fill={t.primary} fillOpacity={0.14} stroke="none" />
      <path d="M 64 118 L 64 234 Q 64 240 70 240 L 198 240 Q 204 240 204 234 L 204 118" fill="none" stroke={t.axis} strokeWidth={2} />
      <path d="M 356 118 L 356 234 Q 356 240 362 240 L 490 240 Q 496 240 496 234 L 496 118" fill="none" stroke={t.axis} strokeWidth={2} />
      {/* Electrodes */}
      <rect x={112} y={92} width={22} height={116} rx={3} fill={t.secondary} opacity={0.92} />
      <rect x={426} y={92} width={22} height={116} rx={3} fill={t.primary} opacity={0.92} />
      {/* Hollow U-shaped salt bridge */}
      <path d="M 184 156 L 184 96 L 376 96 L 376 156" fill="none" stroke={t.axis} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
      <path d="M 184 156 L 184 96 L 376 96 L 376 156" fill="none" stroke={t.canvas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      {/* External wire + electron flow arrows + voltmeter */}
      <polyline points="123,92 123,54 437,54 437,92" fill="none" stroke={t.accent} strokeWidth={2.4} opacity={p} />
      <line x1={170} y1={54} x2={212} y2={54} stroke={t.accent} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} opacity={p} />
      <line x1={348} y1={54} x2={390} y2={54} stroke={t.accent} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} opacity={p} />
      <SvgMathLabel x={190} y={36} text={'e^-'} fill={t.accent} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <circle cx={280} cy={54} r={22} fill={t.canvas} stroke={t.accent} strokeWidth={2} />
      <text x={280} y={58} textAnchor="middle" fill={t.ink} fontSize={11.5} fontWeight={700} fontFamily={t.fontMono}>
        {cellPotentialV !== undefined ? formatScientificText(`${cellPotentialV}V`) : 'V'}
      </text>
      <SvgMathLabel
        x={134}
        y={260}
        text={`${anodeLabel}\\;(${electrolyteLeft})`}
        fill={t.ink}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(anodeLabel) ? latexMode : 'none'}
      />
      <SvgMathLabel
        x={426}
        y={260}
        text={`${cathodeLabel}\\;(${electrolyteRight})`}
        fill={t.ink}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(cathodeLabel) ? latexMode : 'none'}
      />
      <text x={280} y={118} textAnchor="middle" fill={t.muted} fontSize={11} fontWeight={600}>
        {saltBridgeLabel}
      </text>
    </SvgFrame>
  );
};

export * from './extra-visuals.js';
