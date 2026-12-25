import type { DomainFieldSpec } from '../../schemas/index.js';

export const vennProbabilitySchema: readonly DomainFieldSpec[] = [{ name: 'sets', kind: 'array', required: true }];
