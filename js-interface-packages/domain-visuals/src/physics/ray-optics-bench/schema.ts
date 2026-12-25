import type { DomainFieldSpec } from '../../schemas/index.js';

export const rayOpticsBenchSchema: readonly DomainFieldSpec[] = [
  { name: 'focalLength', kind: 'number', required: true },
  { name: 'objectDistance', kind: 'number', required: true },
  { name: 'objectHeight', kind: 'number', required: true },
];
