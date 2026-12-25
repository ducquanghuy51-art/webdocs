import type { DomainFieldSpec } from '../../schemas/index.js';

export const riemannSumSchema: readonly DomainFieldSpec[] = [
  { name: 'a', kind: 'number', required: true },
  { name: 'b', kind: 'number', required: true },
  { name: 'n', kind: 'number', required: true },
];
