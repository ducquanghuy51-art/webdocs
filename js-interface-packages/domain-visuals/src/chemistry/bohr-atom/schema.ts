import type { DomainFieldSpec } from '../../schemas/index.js';

export const bohrAtomSchema: readonly DomainFieldSpec[] = [
  { name: 'symbol', kind: 'string', required: true },
  { name: 'atomicNumber', kind: 'number', required: true },
  { name: 'shells', kind: 'array', required: true },
];
