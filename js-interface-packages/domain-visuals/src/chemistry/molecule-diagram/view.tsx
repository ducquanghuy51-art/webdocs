import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor, inkOnFill } from '../../figure-colors.js';
import { fitBoundsToViewport, trimEndpoint, type Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type LabelRequest, type Segment } from '../../label-layout.js';
import { SvgFrame } from '../../svg-frame.js';
import { formulaRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { moleculeDiagramProfile } from './catalog.js';
import type { MoleculeAtomNode, MoleculeDiagramBond, MoleculeDiagramData } from './types.js';

/**
 * Nguyên tử tô theo vai trò màu của theme, không theo bảng CPK. Ký hiệu đã viết trong từng nguyên tử nên màu không
 * cần gọi tên nguyên tố; bảng CPK có trắng (H) và vàng (S) mất hẳn trên nền giấy, và chiếm mất màu dùng để nhấn.
 */
function markRuns({ charge, polarity }: MoleculeAtomNode): TextRuns | undefined {
  if (!charge && !polarity) return undefined;
  const partial: TextRuns = polarity ? [{ text: 'δ' }, { text: polarity === 'delta+' ? '+' : '−', script: 'sup' }] : [];
  return [...(charge ? [{ text: charge.replace('-', '−') + (polarity ? ' ' : '') }] : []), ...partial];
}

const boxAround = ({ x, y }: Point2D, radius: number): Box => ({ x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 });
/** Góc hướng ra xa các liên kết của nguyên tử, để ký hiệu điện tích không nằm trên nét liên kết. */
function openAngle(center: Point2D, neighbors: readonly Point2D[]): number {
  const bondAngles = neighbors.map(({ x, y }) => Math.atan2(y - center.y, x - center.x));
  const clearance = (degrees: number) =>
    Math.min(Math.PI, ...bondAngles.map((angle) => Math.abs(Math.atan2(Math.sin(angle - (degrees * Math.PI) / 180), Math.cos(angle - (degrees * Math.PI) / 180)))));
  // Góc trên bên phải là chỗ quen thuộc của điện tích; chỉ đổi khi có liên kết đi qua đó.
  return [315, 225, 45, 135, 270, 0, 180, 90].reduce((best, degrees) => (clearance(best) >= Math.PI / 4.5 || clearance(degrees) <= clearance(best) ? best : degrees));
}

interface BondShapeProps {
  readonly bond: MoleculeDiagramBond;
  readonly start: Point2D;
  readonly end: Point2D;
  readonly color: string;
  readonly strokeWidth: number;
}

function BondShape({ bond, start, end, color, strokeWidth }: BondShapeProps) {
  const length = Math.hypot(end.x - start.x, end.y - start.y) || 1;
  const across = { x: -(end.y - start.y) / length, y: (end.x - start.x) / length };
  const point = (along: number, side: number) => ({
    x: start.x + (end.x - start.x) * along + across.x * side,
    y: start.y + (end.y - start.y) * along + across.y * side,
  });
  const line = (from: Point2D, to: Point2D, key: number, dash?: string) => (
    <line key={key} data-part="bond" x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={strokeWidth} strokeLinecap={dash ? 'butt' : 'round'} strokeDasharray={dash} />
  );
  const half = strokeWidth * 2.4;
  if (bond.stereo === 'wedge') {
    const corners = [point(0, 0), point(1, half), point(1, -half)];
    return <polygon data-part="bond" points={corners.map(({ x, y }) => `${x},${y}`).join(' ')} fill={color} />;
  }
  if (bond.stereo === 'hash') {
    const count = Math.max(4, Math.round(length / (strokeWidth * 2.4)));
    return Array.from({ length: count }, (_, index) => {
      const along = (index + 0.5) / count;
      return line(point(along, half * along + strokeWidth * 0.3), point(along, -half * along - strokeWidth * 0.3), index);
    });
  }
  const spread = strokeWidth * 1.55;
  const offsets = { 1: [0], 2: [-spread, spread], 3: [-spread * 1.5, 0, spread * 1.5] }[bond.order ?? 1];
  return offsets.map((offset, index) => line(point(0, offset), point(1, offset), index, bond.dashed ? `${strokeWidth * 2.4} ${strokeWidth * 1.8}` : undefined));
}

/** Công thức cấu tạo phẳng. Tọa độ dùng nguyên khi vừa khung, nếu không thì thu phóng đều để giữ góc liên kết. */
function DrawMoleculeDiagram({ atoms, bonds, theme, progress, width, height, title, className, latexMode, description }: MoleculeDiagramData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' && width === undefined && height === undefined ? 1.5 : 1;
  const w = width ?? 480 * unit;
  const h = height ?? 280 * unit;
  const top = title ? 40 : 0;
  const fontSize = textSizes.label;
  const smallSize = textSizes.figureLabel;
  const radii = new Map(atoms.map((atom) => [atom.id, Math.max(18 * unit, fontSize * 1.05, runsWidth(theme, formulaRuns(atom.element), fontSize) / 2 + 5)]));

  // Chừa chỗ quanh nguyên tử cho điện tích và δ.
  const margin = Math.max(...radii.values()) + (atoms.some((atom) => markRuns(atom)) ? smallSize * 1.6 : 6);
  const used = atoms.map(({ x, y }) => ({ x: x * unit, y: y * unit }));
  const inFrame = used.every(({ x, y }) => x >= margin && x <= w - margin && y >= top + margin && y <= h - margin);
  const roomy = atoms.every((a, i) => atoms.every((b, j) => i >= j || Math.hypot(used[i].x - used[j].x, used[i].y - used[j].y) >= radii.get(a.id)! + radii.get(b.id)! + 8));
  const fit = fitBoundsToViewport(used, { x: 0, y: top, width: w, height: h - top }, margin / Math.min(w, h - top), false);
  const positions = new Map(atoms.map((atom, index) => [atom.id, inFrame && roomy ? used[index] : fit.toSvg(used[index])]));
  const at = (id: string) => positions.get(id)!;

  const drawnBonds = bonds.map((bond) => {
    const { start, end } = trimEndpoint(at(bond.from), at(bond.to), radii.get(bond.from)! + 1, radii.get(bond.to)! + 1);
    return { bond, start, end };
  });
  const segments = drawnBonds.map(({ start, end }): Segment => [start, end]);
  const marks = atoms.flatMap((atom) => {
    const runs = markRuns(atom);
    return runs ? [{ atom, runs }] : [];
  });
  const labelled = drawnBonds.filter(({ bond }) => bond.label);
  const requests: LabelRequest[] = [
    ...marks.map(({ atom, runs }) => ({
      at: at(atom.id),
      width: runsWidth(theme, runs, smallSize),
      height: smallSize * 1.1,
      preferredDeg: openAngle(at(atom.id), bonds.flatMap(({ from, to }) => (from === atom.id ? [at(to)] : to === atom.id ? [at(from)] : []))),
      gap: radii.get(atom.id)! + 2 + runsWidth(theme, runs, smallSize) * 0.25,
    })),
    ...labelled.map(({ bond, start, end }) => {
      // Nhãn đứng ở phía trên của liên kết, vuông góc với nét.
      const normal = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI + 90;
      return {
        at: { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 },
        width: runsWidth(theme, [{ text: bond.label! }], smallSize),
        height: smallSize * 1.2,
        preferredDeg: Math.sin((normal * Math.PI) / 180) > 0 ? normal + 180 : normal,
        gap: stroke.primary * 3,
      };
    }),
  ];
  const placed = placeLabels(requests, { x: 2, y: top, width: w - 4, height: h - top - 2 }, { boxes: atoms.map(({ id }) => boxAround(at(id), radii.get(id)! * 0.72)), segments });

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <g opacity={progress}>
        {drawnBonds.map(({ bond, start, end }, index) => (
          <BondShape key={index} bond={bond} start={start} end={end} color={colors.axis} strokeWidth={stroke.primary * 0.85} />
        ))}
        {labelled.map(({ bond }, index) => {
          const { x, y } = placed[marks.length + index];
          return (
            <text key={index} data-part="bond-label" x={x} y={y} textAnchor="middle" dominantBaseline="central" fill={colors.textSecondary} fontSize={smallSize} paintOrder="stroke fill" stroke={colors.background} strokeWidth={3} strokeLinejoin="round">
              {bond.label}
            </text>
          );
        })}
      </g>
      {atoms.map((atom) => {
        const { x, y } = at(atom.id);
        const fill = atom.emphasis ? colors.highlight : colors.surface;
        return (
          <g key={atom.id}>
            <circle data-part="atom" cx={x} cy={y} r={radii.get(atom.id)} fill={fill} stroke={atom.emphasis ? colors.highlight : colors.accent} strokeWidth={stroke.axis} />
            <ChemLabel theme={theme} part="atom-label" x={x} y={y} runs={formulaRuns(atom.element)} fill={atom.emphasis ? inkOnFill(theme, colors.highlight) : colors.textPrimary} fontSize={fontSize} latexMode={latexMode} />
          </g>
        );
      })}
      {marks.map(({ atom, runs }, index) => (
        <ChemLabel key={atom.id} theme={theme} part="atom-mark" x={placed[index].x} y={placed[index].y} runs={runs} fill={inkFromColor(theme, colors.accent)} fontSize={smallSize} latexMode={latexMode} haloColor={colors.background} />
      ))}
    </SvgFrame>
  );
}

export const MoleculeDiagramView = defineDomainVisualView(moleculeDiagramProfile, DrawMoleculeDiagram);
