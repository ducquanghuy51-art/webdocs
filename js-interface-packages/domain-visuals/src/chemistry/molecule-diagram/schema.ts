import type { DomainFieldSpec } from '../../schemas/index.js';

export const moleculeDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'atoms', kind: 'array', required: true },
  { name: 'bonds', kind: 'array', required: true },
];
