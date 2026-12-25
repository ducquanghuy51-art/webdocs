import type { DomainFieldSpec } from '../../schemas/index.js';

export const phasorDiagramSchema: readonly DomainFieldSpec[] = [{ name: 'phasors', kind: 'array', required: true }];
