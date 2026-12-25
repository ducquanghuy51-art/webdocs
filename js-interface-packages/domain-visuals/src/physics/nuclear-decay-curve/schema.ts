import type { DomainFieldSpec } from '../../schemas/index.js';

export const nuclearDecayCurveSchema: readonly DomainFieldSpec[] = [{ name: 'halfLife', kind: 'number', required: true }];
