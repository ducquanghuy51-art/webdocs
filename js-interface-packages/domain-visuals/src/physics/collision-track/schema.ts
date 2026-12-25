import type { DomainFieldSpec } from '../../schemas/index.js';

export const collisionTrackSchema: readonly DomainFieldSpec[] = [{ name: 'bodies', kind: 'array', required: true }];
