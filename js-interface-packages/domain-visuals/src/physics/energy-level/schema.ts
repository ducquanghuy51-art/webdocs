import type { DomainFieldSpec } from '../../schemas/index.js';

export const energyLevelSchema: readonly DomainFieldSpec[] = [{ name: 'levels', kind: 'array', required: true }];
