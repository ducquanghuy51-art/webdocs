import type { DomainVisualBaseProps } from '../../theme.js';

export interface VectorField2DData {
  /** Trường F(x, y): một hàm trả về `[Fx, Fy]`, hoặc hai biểu thức theo `x`, `y`. */
  readonly field: ((x: number, y: number) => readonly [number, number]) | readonly [string, string];
  readonly xMin?: number;
  readonly xMax?: number;
  readonly yMin?: number;
  readonly yMax?: number;
  /** Số mũi tên theo chiều ngang. */
  readonly density?: number;
}

export interface VectorField2DViewProps extends DomainVisualBaseProps, VectorField2DData {}
