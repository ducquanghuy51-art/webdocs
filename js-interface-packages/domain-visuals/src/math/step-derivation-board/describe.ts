import { toPlainMath } from '../shared/math-text.js';
import { reviewOf } from './schema.js';
import type { StepDerivationBoardData } from './types.js';

export function describeStepDerivationBoard({ steps }: StepDerivationBoardData): string {
  const list = steps.map((step, i) => `Bước ${i + 1}: ${toPlainMath(step.expression)}${step.reason ? ` (${step.reason})` : ''}.`).join(' ');
  const { unverified } = reviewOf(steps);
  const open = unverified.length > 0 ? ` Chưa kiểm được bằng số: bước ${unverified.map((i) => i + 1).join(', ')}.` : '';
  return `Biến đổi từng bước gồm ${steps.length} bước. ${list}${open}`;
}
