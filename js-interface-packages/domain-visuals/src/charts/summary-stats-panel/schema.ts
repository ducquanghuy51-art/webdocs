import type { DomainFieldSpec } from '../../schemas/index.js';

export const summaryStatsPanelSchema: readonly DomainFieldSpec[] = [{ name: 'stats', kind: 'array', required: true }];
