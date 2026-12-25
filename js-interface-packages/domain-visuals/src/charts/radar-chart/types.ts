import type { DomainVisualBaseProps } from '../../theme.js';

export interface RadarSeriesSpec {
  readonly label: string;
  readonly values: readonly number[];
}

export interface RadarChartData {
  readonly axes: readonly string[];
  readonly series: readonly RadarSeriesSpec[];
  /** Giá trị ở vành ngoài cùng, chung cho mọi trục; mặc định 100. */
  readonly maxValue?: number;
}

export interface RadarChartViewProps extends DomainVisualBaseProps, RadarChartData {}
