import type { DomainFieldSpec } from '../../schemas/index.js';

export const graphCanvasSchema: readonly DomainFieldSpec[] = [
  { name: 'nodes', kind: 'array', required: true },
  { name: 'edges', kind: 'array', required: true },
];
