import type { DomainFieldSpec } from '../../schemas/index.js';

export const titrationBenchSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];
