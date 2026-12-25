import type { DomainFieldSpec } from '../../schemas/index.js';

export const orbitalBoxSchema: readonly DomainFieldSpec[] = [{ name: 'orbitals', kind: 'array', required: true }];
