import type { DomainFieldSpec } from '../../schemas/index.js';

export const codeWindowSchema: readonly DomainFieldSpec[] = [{ name: 'code', kind: 'string', required: true }];
