import type { DomainFieldSpec } from '../../schemas/index.js';

export const unitCircleSchema: readonly DomainFieldSpec[] = [{ name: 'angleDeg', kind: 'number', required: true }];
