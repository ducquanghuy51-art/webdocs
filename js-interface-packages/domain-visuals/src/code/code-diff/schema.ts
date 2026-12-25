import type { DomainFieldSpec } from '../../schemas/index.js';

export const codeDiffSchema: readonly DomainFieldSpec[] = [{ name: 'lines', kind: 'array', required: true }];
