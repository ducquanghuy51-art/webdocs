import type { DomainVisualBaseProps } from '../../theme.js';

export interface RayOpticsBenchViewProps extends DomainVisualBaseProps {
  readonly focalLength: number;
  readonly objectDistance: number;
  readonly objectHeight: number;
  readonly lensKind?: 'converging' | 'diverging';
}
