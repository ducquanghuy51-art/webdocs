import type { DomainFieldSpec } from '../../schemas/index.js';

export const coordinatePlaneSchema: readonly DomainFieldSpec[] = [
  { name: 'xMin', kind: 'number', required: true },
  { name: 'xMax', kind: 'number', required: true },
  { name: 'yMin', kind: 'number', required: true },
  { name: 'yMax', kind: 'number', required: true },
  { name: 'curves', kind: 'array', required: true },
];
