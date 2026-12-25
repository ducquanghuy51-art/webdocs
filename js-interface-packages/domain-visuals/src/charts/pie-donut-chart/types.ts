import type { DomainVisualBaseProps } from '../../theme.js';

export interface PieDonutSlice {
  readonly label: string;
  readonly value: number;
}

export interface PieDonutChartData {
  readonly slices: readonly PieDonutSlice[];
  /** Bán kính lỗ so với bán kính ngoài; 0 là biểu đồ tròn. */
  readonly innerRadiusRatio?: number;
  readonly centerLabel?: string;
}

export interface PieDonutChartViewProps extends DomainVisualBaseProps, PieDonutChartData {}
