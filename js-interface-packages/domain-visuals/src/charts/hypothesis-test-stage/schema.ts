import type { DomainFieldSpec } from '../../schemas/index.js';

export const hypothesisTestStageSchema: readonly DomainFieldSpec[] = [
  { name: 'h0', kind: 'string', required: true },
  { name: 'h1', kind: 'string', required: true },
  { name: 'statisticValue', kind: 'number', required: true },
  { name: 'criticalValue', kind: 'number', required: true },
];
