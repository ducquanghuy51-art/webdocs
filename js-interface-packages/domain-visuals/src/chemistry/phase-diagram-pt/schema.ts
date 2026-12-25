import type { DomainFieldSpec } from '../../schemas/index.js';

export const phaseDiagramPTSchema: readonly DomainFieldSpec[] = [
  { name: 'triplePoint', kind: 'object', required: true },
  { name: 'criticalPoint', kind: 'object', required: true },
];
