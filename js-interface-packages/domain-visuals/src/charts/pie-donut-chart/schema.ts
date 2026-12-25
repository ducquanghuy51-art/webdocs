import type { DomainFieldSpec } from '../../schemas/index.js';

export const pieDonutChartSchema: readonly DomainFieldSpec[] = [{ name: 'slices', kind: 'array', required: true }];
