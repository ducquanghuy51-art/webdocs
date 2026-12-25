import type { DomainVisualBaseProps } from '../../theme.js';

export interface BarChartItem {
  readonly label: string;
  readonly value: number;
}

export interface BarChartData {
  readonly bars: readonly BarChartItem[];
  /** Đơn vị viết sau giá trị trên mỗi cột. */
  readonly unit?: string;
}

export interface BarChartViewProps extends DomainVisualBaseProps, BarChartData {}
