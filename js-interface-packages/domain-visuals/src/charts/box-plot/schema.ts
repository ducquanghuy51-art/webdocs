import type { DomainFieldSpec } from '../../schemas/index.js';

export const boxPlotSchema: readonly DomainFieldSpec[] = [{ name: 'groups', kind: 'array', required: true }];
