import type { DomainVisualBaseProps } from '../../theme.js';

export interface CollisionBody {
  readonly label: string;
  readonly mass: number;
  readonly velocityBefore: number;
  readonly velocityAfter: number;
}

export interface CollisionTrackData {
  /** Vật bên trái, rồi vật bên phải; vận tốc dương là sang phải. */
  readonly bodies: readonly [CollisionBody, CollisionBody];
  readonly elastic?: boolean;
  readonly showMomentumBar?: boolean;
}

export interface CollisionTrackViewProps extends DomainVisualBaseProps, CollisionTrackData {}
