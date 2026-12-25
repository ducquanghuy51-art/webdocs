import { toPlainMath } from '../shared/math-text.js';
import type { StepDerivationBoardData } from './types.js';

export function describeStepDerivationBoard({ steps }: StepDerivationBoardData): string {
  const list = steps.map((step, i) => `Bước ${i + 1}: ${toPlainMath(step.expression)}${step.reason ? ` (${step.reason})` : ''}.`).join(' ');
  return `Biến đổi từng bước gồm ${steps.length} bước. ${list}`;
}
