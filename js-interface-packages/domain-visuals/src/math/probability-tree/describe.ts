import { toPlainMath } from '../shared/math-text.js';
import { leavesOf, probabilityText } from './probability.js';
import type { ProbabilityTreeData } from './types.js';

export function describeProbabilityTree({ root }: ProbabilityTreeData): string {
  const leaves = leavesOf(root);
  const list = leaves
    .map(({ names, joint }) => `${names.map(toPlainMath).join(' rồi ')}${joint === undefined || names.length < 2 ? '' : `: ${probabilityText(joint)}`}`)
    .join('; ');
  return `Cây xác suất với ${leaves.length} kết cục. ${list}.`;
}
