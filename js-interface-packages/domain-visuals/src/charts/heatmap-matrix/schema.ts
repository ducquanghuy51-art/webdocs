import type { DomainFieldSpec } from '../../schemas/index.js';

export const heatmapMatrixSchema: readonly DomainFieldSpec[] = [
  { name: 'rowLabels', kind: 'array', required: true },
  { name: 'columnLabels', kind: 'array', required: true },
  { name: 'values', kind: 'array', required: true },
];
