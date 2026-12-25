import type { DomainFieldSpec } from '../../schemas/index.js';

export const radarChartSchema: readonly DomainFieldSpec[] = [
  { name: 'axes', kind: 'array', required: true },
  { name: 'series', kind: 'array', required: true },
];
