import type { DomainVisualBaseProps } from '../../theme.js';

export interface CollisionBody {
  readonly label: string;
  readonly mass: number;
  readonly velocityBefore: number;
  readonly velocityAfter: number;
}

export interface CollisionTrackViewProps extends DomainVisualBaseProps {
  readonly bodies: readonly [CollisionBody, CollisionBody];
  readonly elastic?: boolean;
  readonly showMomentumBar?: boolean;
}
