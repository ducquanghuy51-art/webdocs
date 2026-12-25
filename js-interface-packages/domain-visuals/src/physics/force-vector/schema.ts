import type { DomainFieldSpec } from '../../schemas/index.js';

export const forceVectorSchema: readonly DomainFieldSpec[] = [{ name: 'vectors', kind: 'array', required: true }];
