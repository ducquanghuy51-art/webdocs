import type { DomainVisualBaseProps } from '../../theme.js';

export interface LineChartSeries {
  readonly label: string;
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly color?: string;
}

export interface LineChartViewProps extends DomainVisualBaseProps {
  readonly series: readonly LineChartSeries[];
  readonly xLabel?: string;
  readonly yLabel?: string;
}
