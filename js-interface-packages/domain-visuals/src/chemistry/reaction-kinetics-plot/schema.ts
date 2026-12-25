import type { DomainFieldSpec } from '../../schemas/index.js';

export const reactionKineticsPlotSchema: readonly DomainFieldSpec[] = [{ name: 'series', kind: 'array', required: true }];
