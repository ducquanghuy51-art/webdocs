import { toPlainMath } from '../shared/math-text.js';
import { weightText } from './layout.js';
import type { GraphCanvasData, GraphEdgeItem } from './types.js';

export function describeGraphCanvas({ nodes, edges }: GraphCanvasData): string {
  const names = new Map(nodes.map(({ id, label }) => [id, toPlainMath(label ?? id)]));
  const edgeName = ({ from, to, directed }: GraphEdgeItem) => `${names.get(from)}${directed ? '→' : '–'}${names.get(to)}`;
  const kind = edges.length > 0 && edges.every(({ directed }) => directed) ? 'Đồ thị có hướng' : 'Đồ thị';
  const sentences = [`${kind} gồm ${nodes.length} đỉnh ${[...names.values()].join(', ')}.`];
  if (edges.length > 0) {
    const list = edges.map((edge) => `${edgeName(edge)}${edge.weight === undefined ? '' : ` (${toPlainMath(weightText(edge.weight))})`}`);
    sentences.push(`Các cạnh ${list.join(', ')}.`);
  }
  const marked = [...nodes.filter(({ emphasis }) => emphasis).map(({ id }) => names.get(id)!), ...edges.filter(({ emphasis }) => emphasis).map(edgeName)];
  if (marked.length > 0) sentences.push(`Nhấn mạnh ${marked.join(', ')}.`);
  return sentences.join(' ');
}
