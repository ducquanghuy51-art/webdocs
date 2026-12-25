import type { DomainVisualBaseProps } from '../../theme.js';

export interface LineChartPoint {
  readonly x: number;
  readonly y: number;
}

export interface LineChartSeries {
  readonly label: string;
  readonly points: readonly LineChartPoint[];
  /**
   * `data` (mặc định): số liệu rời, mỗi điểm có ký hiệu, nối bằng đoạn thẳng.
   * `curve`: các điểm lấy mẫu dày trên một hàm trơn, chỉ vẽ đường.
   */
  readonly kind?: 'data' | 'curve';
}

export interface LineChartData {
  readonly series: readonly LineChartSeries[];
  readonly xLabel?: string;
  readonly yLabel?: string;
}

export interface LineChartViewProps extends DomainVisualBaseProps, LineChartData {}
