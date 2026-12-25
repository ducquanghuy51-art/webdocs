import type { DomainFieldSpec } from '../../schemas/index.js';

export const traceTableSchema: readonly DomainFieldSpec[] = [
  { name: 'columns', kind: 'array', required: true },
  { name: 'steps', kind: 'array', required: true },
];
