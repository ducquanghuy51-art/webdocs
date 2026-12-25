import type { DomainFieldSpec } from '../../schemas/index.js';

export const geometryCanvasSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];
