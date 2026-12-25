import type { DomainFieldSpec } from '../../schemas/index.js';

export const probabilityTreeSchema: readonly DomainFieldSpec[] = [{ name: 'root', kind: 'object', required: true }];
