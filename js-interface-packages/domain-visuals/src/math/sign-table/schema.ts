import type { DomainFieldSpec } from '../../schemas/index.js';

export const signTableSchema: readonly DomainFieldSpec[] = [
  { name: 'xValues', kind: 'array', required: true },
  { name: 'rows', kind: 'array', required: true },
];
