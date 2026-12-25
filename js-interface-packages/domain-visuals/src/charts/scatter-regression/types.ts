import type { DomainVisualBaseProps } from '../../theme.js';

export interface ScatterPoint {
  readonly x: number;
  readonly y: number;
}

export interface ScatterRegressionData {
  /** Tên đại lượng ở trục ngang, kèm đơn vị. */
  readonly xLabel?: string;
  /** Tên đại lượng ở trục đứng, kèm đơn vị. */
  readonly yLabel?: string;
  readonly points: readonly ScatterPoint[];
  /** Hệ số góc của đường bình phương tối thiểu; phải khớp với `points`. */
  readonly slope?: number;
  /** Tung độ gốc của đường bình phương tối thiểu; phải khớp với `points`. */
  readonly intercept?: number;
  /** Hệ số xác định R²; phải khớp với `points`. */
  readonly rSquared?: number;
  readonly showEquation?: boolean;
  readonly showR2?: boolean;
  readonly showResiduals?: boolean;
}

export interface ScatterRegressionViewProps extends DomainVisualBaseProps, ScatterRegressionData {}
