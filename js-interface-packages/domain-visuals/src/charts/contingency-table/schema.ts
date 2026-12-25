import type { DomainFieldSpec } from '../../schemas/index.js';

export const contingencyTableSchema: readonly DomainFieldSpec[] = [
  { name: 'rowLabels', kind: 'array', required: true },
  { name: 'columnLabels', kind: 'array', required: true },
  { name: 'counts', kind: 'array', required: true },
];
