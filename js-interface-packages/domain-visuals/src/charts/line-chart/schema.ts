import type { DomainFieldSpec } from '../../schemas/index.js';

export const lineChartSchema: readonly DomainFieldSpec[] = [{ name: 'series', kind: 'array', required: true }];
