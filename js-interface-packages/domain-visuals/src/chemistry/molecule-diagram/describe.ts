import type { MoleculeDiagramData } from './types.js';

const ORDER_NAMES = { 1: 'đơn', 2: 'đôi', 3: 'ba' } as const;
const STEREO_NAMES = { wedge: ' hướng về phía người xem', hash: ' hướng ra phía sau' } as const;

export function describeMoleculeDiagram({ atoms, bonds }: MoleculeDiagramData): string {
  const names = new Map(atoms.map(({ id, element, charge, polarity }) => [
    id,
    `${element}${charge ? ` mang điện ${charge}` : ''}${polarity ? ` (${polarity === 'delta+' ? 'δ+' : 'δ−'})` : ''}`,
  ]));
  const list = bonds.map(({ from, to, order = 1, label, dashed, stereo }) =>
    `${names.get(from)} với ${names.get(to)}: ${dashed ? 'liên kết yếu, nét đứt' : `liên kết ${ORDER_NAMES[order]}`}${stereo ? STEREO_NAMES[stereo] : ''}${label ? `, ${label}` : ''}`,
  );
  return `Công thức cấu tạo gồm ${atoms.length} đỉnh ${atoms.map(({ element }) => element).join(', ')}${list.length > 0 ? `; ${list.join('; ')}` : ''}.`;
}
