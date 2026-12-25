import type { DomainVisualBaseProps } from '../../theme.js';

export interface BarChartItem {
  readonly label: string;
  readonly value: number;
  readonly color?: string;
}

export interface BarChartViewProps extends DomainVisualBaseProps {
  readonly bars: readonly BarChartItem[];
  readonly unit?: string;
}
