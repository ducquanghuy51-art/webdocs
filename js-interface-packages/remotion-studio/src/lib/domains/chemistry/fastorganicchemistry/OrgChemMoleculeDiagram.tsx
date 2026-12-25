import React from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface MoleculeAtom {
  id: string;
  symbol: string;
  x: number;
  y: number;
  color?: string;
  highlight?: boolean;
  /** Render `symbol` directly as KaTeX LaTeX without `\text{...}` wrapping (e.g. `CH_3`, `NH_4^+`). */
  rawLatex?: boolean;
  /** Number of lone electron pairs (0..3) rendered around the outer side of the atom */
  lonePairs?: number;
  /** Formal or partial charge badge rendered near atom (e.g. "\\delta^+", "\\delta^-", "+") */
  formalCharge?: string;
  /** Hide explicit C label at vertex for skeletal organic formulas */
  skeletalCarbon?: boolean;
}

export interface MoleculeBond {
  from: string;
  to: string;
  order?: 1 | 2 | 3;
  stereo?: 'none' | 'wedge' | 'dash';
  kind?: 'covalent' | 'coordinate' | 'hbond';
  state?: 'intact' | 'breaking' | 'forming';
}

export interface MoleculeCurvedArrow {
  id?: string;
  from: [number, number] | string;
  to: [number, number] | string;
  electrons?: 1 | 2;
  bendPx?: number;
  color?: string;
  delayFrames?: number;
}

export interface MoleculeAromaticRing {
  atomIds: string[];
  radius?: number;
}

export interface OrgChemMoleculeDiagramProps {
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
  aromaticRings?: MoleculeAromaticRing[];
  curvedArrows?: MoleculeCurvedArrow[];
  width?: number;
  height?: number;
  atomRadius?: number;
  bondColor?: string;
  backgroundColor?: string;
  delayFrames?: number;
  staggerFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const OrgChemMoleculeDiagram: React.FC<OrgChemMoleculeDiagramProps> = ({
  atoms,
  bonds,
  aromaticRings,
  curvedArrows,
  width = 900,
  height = 600,
  atomRadius = 30,
  bondColor,
  backgroundColor,
  delayFrames = 0,
  staggerFrames = 4,
  ariaLabel = '2D molecular structure diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedBondColor = bondColor ?? theme.colors.textSecondary;
  const resolvedBgColor = backgroundColor ?? theme.colors.background;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const atomMap = new Map<string, MoleculeAtom>();
  let cxSum = 0;
  let cySum = 0;
  for (const atom of atoms) {
    atomMap.set(atom.id, atom);
    cxSum += atom.x;
    cySum += atom.y;
  }
  const molCx = atoms.length > 0 ? cxSum / atoms.length : width / 2;
  const molCy = atoms.length > 0 ? cySum / atoms.length : height / 2;

  const resolveEndpoint = (ep: [number, number] | string): [number, number] | null => {
    if (Array.isArray(ep)) return ep;
    const found = atomMap.get(ep);
    return found ? [found.x, found.y] : null;
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Aromatic conjugated rings */}
      {aromaticRings?.map((ring, rIdx) => {
        const pts = ring.atomIds
          .map((id) => atomMap.get(id))
          .filter((a): a is MoleculeAtom => Boolean(a));
        if (pts.length < 3) return null;
        const rcx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;
        const rcy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;
        const avgR =
          pts.reduce((acc, p) => acc + Math.hypot(p.x - rcx, p.y - rcy), 0) / pts.length;
        const circleR = ring.radius ?? avgR * 0.56;
        const ringProg = interpolate(frame - (delayFrames + rIdx * 6), [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <circle
            key={`arom-${rIdx}`}
            cx={rcx}
            cy={rcy}
            r={circleR}
            fill="none"
            stroke={resolvedBondColor}
            strokeWidth={2.8}
            strokeDasharray="6 4"
            opacity={ringProg}
          />
        );
      })}

      {/* Render bonds below atoms */}
      {bonds.map((bond, idx) => {
        const a = atomMap.get(bond.from);
        const b = atomMap.get(bond.to);
        if (!a || !b) {
          return null;
        }
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const nx = -dy / len;
        const ny = dx / len;

        const order = bond.order ?? 1;
        const stereo = bond.stereo ?? 'none';
        const kind = bond.kind ?? 'covalent';
        const bondState = bond.state ?? 'intact';

        const bondProgress = interpolate(
          frame - (delayFrames + idx * staggerFrames),
          [0, 14],
          [0, 1],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
        );

        const ex = a.x + dx * bondProgress;
        const ey = a.y + dy * bondProgress;

        const strokeCol =
          bondState === 'breaking'
            ? theme.colors.tones.danger.ink
            : bondState === 'forming'
              ? theme.colors.tones.success.ink
              : kind === 'hbond'
                ? theme.colors.accent
                : resolvedBondColor;

        if (stereo === 'wedge') {
          const halfBase = 9 * bondProgress;
          return (
            <polygon
              key={`bond-${bond.from}-${bond.to}-${idx}`}
              points={`${a.x.toFixed(1)},${a.y.toFixed(1)} ${(ex + nx * halfBase).toFixed(1)},${(ey + ny * halfBase).toFixed(1)} ${(ex - nx * halfBase).toFixed(1)},${(ey - ny * halfBase).toFixed(1)}`}
              fill={strokeCol}
              opacity={bondProgress > 0 ? 0.92 : 0}
            />
          );
        }

        if (stereo === 'dash') {
          const rungs = 6;
          return (
            <g key={`bond-${bond.from}-${bond.to}-${idx}`} opacity={bondProgress > 0 ? 1 : 0}>
              {Array.from({length: rungs}, (_, rIdx) => {
                const frac = (rIdx + 1) / (rungs + 1);
                if (frac > bondProgress) return null;
                const px = a.x + dx * frac;
                const py = a.y + dy * frac;
                const halfRung = 2 + frac * 7.5;
                return (
                  <line
                    key={`rung-${rIdx}`}
                    x1={px - nx * halfRung}
                    y1={py - ny * halfRung}
                    x2={px + nx * halfRung}
                    y2={py + ny * halfRung}
                    stroke={strokeCol}
                    strokeWidth={2.8}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          );
        }

        if (kind === 'coordinate') {
          const trimEnd = b.skeletalCarbon ? 4 : Math.min(len * 0.35, atomRadius + 6);
          const ax2 = a.x + (dx - ux * trimEnd) * bondProgress;
          const ay2 = a.y + (dy - uy * trimEnd) * bondProgress;
          const ang = Math.atan2(dy, dx);
          const head = 11;
          return (
            <g key={`bond-${bond.from}-${bond.to}-${idx}`} opacity={bondProgress > 0 ? 1 : 0}>
              <line
                x1={a.x}
                y1={a.y}
                x2={ax2}
                y2={ay2}
                stroke={strokeCol}
                strokeWidth={3.2}
                strokeLinecap="round"
              />
              {bondProgress > 0.6 && (
                <polygon
                  points={`${ax2},${ay2} ${ax2 - head * Math.cos(ang - Math.PI / 6)},${ay2 - head * Math.sin(ang - Math.PI / 6)} ${ax2 - head * Math.cos(ang + Math.PI / 6)},${ay2 - head * Math.sin(ang + Math.PI / 6)}`}
                  fill={strokeCol}
                />
              )}
            </g>
          );
        }

        const offsets = order === 1 ? [0] : order === 2 ? [-6, 6] : [-9, 0, 9];
        const dashArr =
          kind === 'hbond' ? '4 6' : bondState !== 'intact' ? '7 5' : undefined;

        return (
          <g key={`bond-${bond.from}-${bond.to}-${idx}`} opacity={bondProgress > 0 ? 1 : 0}>
            {offsets.map((off, oIdx) => (
              <line
                key={`bline-${oIdx}`}
                x1={a.x + nx * off}
                y1={a.y + ny * off}
                x2={ex + nx * off}
                y2={ey + ny * off}
                stroke={strokeCol}
                strokeWidth={kind === 'hbond' ? 2.6 : 3.5}
                strokeDasharray={dashArr}
                strokeLinecap="round"
              />
            ))}
            {bondState === 'breaking' && bondProgress > 0.5 && (
              <g transform={`translate(${(a.x + b.x) / 2}, ${(a.y + b.y) / 2})`}>
                <line x1={-7} y1={-7} x2={7} y2={7} stroke={theme.colors.tones.danger.ink} strokeWidth={2.5} />
                <line x1={7} y1={-7} x2={-7} y2={7} stroke={theme.colors.tones.danger.ink} strokeWidth={2.5} />
              </g>
            )}
          </g>
        );
      })}

      {/* Render atoms on top with mask circles, lone pairs & formal charges */}
      {atoms.map((atom, idx) => {
        const localFrame = Math.max(0, frame - (delayFrames + idx * staggerFrames));
        const scale = (reducedMotion ? 1 : spring({
          frame: localFrame,
          fps,
          config: {damping: 16, stiffness: 150},
        }));
        const highlightPulse = atom.highlight
          ? 1 + 0.08 * Math.sin((localFrame / fps) * 4)
          : 1;
        const atomColor = atom.color ?? theme.colors.textPrimary;

        // Outward direction from molecule centroid for lone pairs / charge placement
        const odx = atom.x - molCx;
        const ody = atom.y - molCy;
        const olen = Math.hypot(odx, ody);
        const outAngle = olen > 2 ? Math.atan2(ody, odx) : -Math.PI / 2;

        return (
          <g
            key={atom.id}
            transform={`translate(${atom.x}, ${atom.y}) scale(${(scale * highlightPulse).toFixed(3)})`}
          >
            {atom.highlight && (
              <circle
                cx={0}
                cy={0}
                r={atom.skeletalCarbon ? 14 : atomRadius + 10}
                fill={theme.colors.accentSoft}
                stroke={theme.colors.accent}
                strokeWidth={2.5}
              />
            )}

            {!atom.skeletalCarbon ? (
              <>
                <circle cx={0} cy={0} r={atomRadius} fill={resolvedBgColor} />
                <SvgLatex
                  latex={atom.rawLatex ? atom.symbol : `\\text{${atom.symbol}}`}
                  x={0}
                  y={0}
                  fontSize={28}
                  color={atomColor}
                  anchor="center"
                  boxWidth={atomRadius * 2.4}
                  boxHeight={atomRadius * 2}
                />
              </>
            ) : (
              <circle cx={0} cy={0} r={4} fill={resolvedBondColor} />
            )}

            {/* Lone electron pairs */}
            {atom.lonePairs &&
              atom.lonePairs > 0 &&
              Array.from({length: Math.min(3, atom.lonePairs)}, (_, lpIdx) => {
                const spread = atom.lonePairs === 1 ? 0 : (lpIdx - (atom.lonePairs! - 1) / 2) * 0.9;
                const ang = outAngle + spread;
                const pr = (atom.skeletalCarbon ? 10 : atomRadius) + 8;
                const pcx = pr * Math.cos(ang);
                const pcy = pr * Math.sin(ang);
                const tx = -Math.sin(ang) * 4.5;
                const ty = Math.cos(ang) * 4.5;
                return (
                  <g key={`lp-${lpIdx}`}>
                    <circle cx={pcx - tx} cy={pcy - ty} r={2.8} fill={theme.colors.tones.warning.ink} />
                    <circle cx={pcx + tx} cy={pcy + ty} r={2.8} fill={theme.colors.tones.warning.ink} />
                  </g>
                );
              })}

            {/* Formal or partial charge badge */}
            {atom.formalCharge && (
              <SvgLatex
                latex={atom.formalCharge}
                x={Math.cos(outAngle - 0.55) * (atomRadius + 14)}
                y={Math.sin(outAngle - 0.55) * (atomRadius + 14)}
                fontSize={18}
                color={
                  atom.formalCharge.includes('-') ? theme.colors.tones.danger.ink : theme.colors.accent
                }
                halo
              />
            )}
          </g>
        );
      })}

      {/* Electron-pushing curved arrows for reaction mechanisms */}
      {curvedArrows?.map((ca, idx) => {
        const p1 = resolveEndpoint(ca.from);
        const p2 = resolveEndpoint(ca.to);
        if (!p1 || !p2) return null;

        const caDelay = ca.delayFrames ?? delayFrames + atoms.length * staggerFrames + idx * 10;
        const prog = interpolate(frame - caDelay, [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (prog <= 0.02) return null;

        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const bend = ca.bendPx ?? -48;
        const cpx = mx + nx * bend;
        const cpy = my + ny * bend;

        // Evaluate quadratic Bezier point at t = prog and tangent
        const u = prog;
        const tipX = (1 - u) * (1 - u) * p1[0] + 2 * (1 - u) * u * cpx + u * u * p2[0];
        const tipY = (1 - u) * (1 - u) * p1[1] + 2 * (1 - u) * u * cpy + u * u * p2[1];
        const dtx = 2 * (1 - u) * (cpx - p1[0]) + 2 * u * (p2[0] - cpx);
        const dty = 2 * (1 - u) * (cpy - p1[1]) + 2 * u * (p2[1] - cpy);
        const ang = Math.atan2(dty, dtx);
        const col = ca.color ?? theme.colors.tones.warning.ink;
        const head = 11;

        // Subdivided polyline up to u = prog for crisp deterministic reveal
        const segs = 20;
        const pts: string[] = [];
        for (let s = 0; s <= segs; s++) {
          const ts = (u * s) / segs;
          const sx = (1 - ts) * (1 - ts) * p1[0] + 2 * (1 - ts) * ts * cpx + ts * ts * p2[0];
          const sy = (1 - ts) * (1 - ts) * p1[1] + 2 * (1 - ts) * ts * cpy + ts * ts * p2[1];
          pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
        }

        const isRadical = ca.electrons === 1;

        return (
          <g key={ca.id ?? `ca-${idx}`}>
            <polyline
              points={pts.join(' ')}
              fill="none"
              stroke={col}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {isRadical ? (
              <polygon
                points={`${tipX},${tipY} ${tipX - head * Math.cos(ang - Math.PI / 5)},${tipY - head * Math.sin(ang - Math.PI / 5)} ${tipX - head * 0.45 * Math.cos(ang)},${tipY - head * 0.45 * Math.sin(ang)}`}
                fill={col}
              />
            ) : (
              <polygon
                points={`${tipX},${tipY} ${tipX - head * Math.cos(ang - Math.PI / 6)},${tipY - head * Math.sin(ang - Math.PI / 6)} ${tipX - head * Math.cos(ang + Math.PI / 6)},${tipY - head * Math.sin(ang + Math.PI / 6)}`}
                fill={col}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
