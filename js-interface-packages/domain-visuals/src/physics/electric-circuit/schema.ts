import type { DomainFieldSpec } from '../../schemas/index.js';

export const electricCircuitSchema: readonly DomainFieldSpec[] = [{ name: 'elements', kind: 'array', required: true }];
