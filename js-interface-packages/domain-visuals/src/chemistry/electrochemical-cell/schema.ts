import type { DomainFieldSpec } from '../../schemas/index.js';

export const electrochemicalCellSchema: readonly DomainFieldSpec[] = [
  { name: 'anodeLabel', kind: 'string', required: true },
  { name: 'cathodeLabel', kind: 'string', required: true },
];
