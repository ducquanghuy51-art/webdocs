import type { DomainVisualBaseProps } from '../../theme.js';

export interface VectorField2DViewProps extends DomainVisualBaseProps {
  /** Trường vector F(x, y) = [Fx, Fy]. */
  readonly field: (x: number, y: number) => readonly [number, number];
  readonly xMin?: number;
  readonly xMax?: number;
  readonly yMin?: number;
  readonly yMax?: number;
  readonly density?: number;
}
