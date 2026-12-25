import { toPlainMath } from '../shared/math-text.js';
import type { VennProbabilityData } from './types.js';
import { unionFormula } from './values.js';

export function describeVennProbability(data: VennProbabilityData): string {
  const sets = data.sets.map((set) => (set.value ? `${set.label} (${toPlainMath(set.value)})` : set.label)).join(', ');
  const middle = data.intersectionLabel ? ` Phần giao: ${toPlainMath(data.intersectionLabel)}.` : '';
  const union = unionFormula(data);
  return `Biểu đồ Venn gồm ${data.sets.length} biến cố ${sets}.${middle}${union ? ` ${union}.` : ''}`;
}
