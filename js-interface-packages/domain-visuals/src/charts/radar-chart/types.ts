import type { DomainVisualBaseProps } from '../../theme.js';

export interface RadarSeriesSpec {
  readonly label: string;
  readonly values: readonly number[];
  readonly color?: string;
}

export interface RadarChartViewProps extends DomainVisualBaseProps {
  readonly axes: readonly string[];
  readonly series: readonly RadarSeriesSpec[];
  readonly maxValue?: number;
}
