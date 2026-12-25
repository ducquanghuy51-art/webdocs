import type { DomainFieldSpec } from '../../schemas/index.js';

export const scatterRegressionSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];
