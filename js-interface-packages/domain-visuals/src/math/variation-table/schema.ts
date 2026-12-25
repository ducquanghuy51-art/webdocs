import type { DomainFieldSpec } from '../../schemas/index.js';

export const variationTableSchema: readonly DomainFieldSpec[] = [
  { name: 'xValues', kind: 'array', required: true },
  { name: 'derivativeSigns', kind: 'array', required: true },
  { name: 'yValues', kind: 'array', required: true },
];
