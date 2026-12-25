import type { DomainFieldSpec } from '../../schemas/index.js';

export const numberLineSchema: readonly DomainFieldSpec[] = [
  { name: 'min', kind: 'number', required: true },
  { name: 'max', kind: 'number', required: true },
];
