import type { DomainFieldSpec } from '../../schemas/index.js';

export const energyProfileSchema: readonly DomainFieldSpec[] = [
  { name: 'reactantsEnergy', kind: 'number', required: true },
  { name: 'activationEnergy', kind: 'number', required: true },
  { name: 'productsEnergy', kind: 'number', required: true },
];
