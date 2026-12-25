import type { PlotPoint, PlotSeries } from '../../contracts/science.js';
import type { DomainVisualBaseProps } from '../../theme.js';

/** Đường khai bằng dãy điểm: mẫu của một hàm (`curve`) hoặc số đo, đường gấp khúc (`data`). */
export interface SampledCurve extends PlotSeries {
  readonly expression?: undefined;
}

/** Đồ thị khai bằng công thức; hình tự lấy mẫu dày trên cả trục Ox. */
export interface FormulaCurve {
  readonly kind: 'curve';
  readonly expression: string;
  readonly label?: string;
  readonly points?: undefined;
}

export type CoordinateCurveItem = SampledCurve | FormulaCurve;

export interface CoordinatePoint extends PlotPoint {
  readonly label?: string;
}

export interface CoordinatePlaneData {
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly curves: readonly CoordinateCurveItem[];
  readonly points?: readonly CoordinatePoint[];
}

export interface CoordinatePlaneViewProps extends DomainVisualBaseProps, CoordinatePlaneData {}
