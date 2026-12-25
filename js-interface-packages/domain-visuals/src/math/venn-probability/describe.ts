import { toPlainMath } from '../shared/math-text.js';
import type { VennProbabilityData } from './types.js';
import { nestedSets, unionFormula } from './values.js';

export function describeVennProbability(data: VennProbabilityData): string {
  const sets = data.sets.map((set) => (set.value ? `${set.label} (${toPlainMath(set.value)})` : set.label)).join(', ');
  const middle = data.intersectionLabel ? ` Phần giao: ${toPlainMath(data.intersectionLabel)}.` : '';
  const union = unionFormula(data);
  const nested = nestedSets(data);
  const relation = !nested
    ? ''
    : nested.equal
      ? ` Hai biến cố ${data.sets[0].label} và ${data.sets[1].label} trùng nhau.`
      : ` Biến cố ${data.sets[nested.inner].label} nằm trong biến cố ${data.sets[nested.outer].label}.`;
  return `Biểu đồ Venn gồm ${data.sets.length} biến cố ${sets}.${middle}${relation}${union ? ` ${union}.` : ''}`;
}
