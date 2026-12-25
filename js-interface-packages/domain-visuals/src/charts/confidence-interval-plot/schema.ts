import type { DomainFieldSpec } from '../../schemas/index.js';

export const confidenceIntervalPlotSchema: readonly DomainFieldSpec[] = [{ name: 'intervals', kind: 'array', required: true }];
