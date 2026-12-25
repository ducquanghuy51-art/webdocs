import type { DomainFieldSpec } from '../../schemas/index.js';

export const discretePMFChartSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];
