import type { DomainFieldSpec } from '../../schemas/index.js';

export const hessCycleDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'states', kind: 'array', required: true },
  { name: 'steps', kind: 'array', required: true },
];
