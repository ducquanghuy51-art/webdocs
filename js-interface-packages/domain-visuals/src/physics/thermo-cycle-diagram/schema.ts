import type { DomainFieldSpec } from '../../schemas/index.js';

export const thermoCycleDiagramSchema: readonly DomainFieldSpec[] = [{ name: 'states', kind: 'array', required: true }];
