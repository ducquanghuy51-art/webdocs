import type { DomainFieldSpec } from '../../schemas/index.js';

export const springOscillatorSchema: readonly DomainFieldSpec[] = [
  { name: 'amplitude', kind: 'number', required: true },
  { name: 'period', kind: 'number', required: true },
];
