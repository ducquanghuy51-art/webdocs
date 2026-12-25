import type { DomainFieldSpec } from '../../schemas/index.js';

export const histogramSchema: readonly DomainFieldSpec[] = [{ name: 'bins', kind: 'array', required: true }];
