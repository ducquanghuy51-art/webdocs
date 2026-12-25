import type { DomainVisualBaseProps } from '../../theme.js';

/** Năm số đặc trưng của một nhóm. Quy ước râu: xem `min`, `max`. */
export interface BoxPlotGroup {
  readonly id?: string;
  readonly label: string;
  /** Đầu râu dưới: giá trị nhỏ nhất không phải ngoại lai. */
  readonly min: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  /** Đầu râu trên: giá trị lớn nhất không phải ngoại lai. */
  readonly max: number;
  readonly mean?: number;
  /** Giá trị cách hộp hơn 1,5 lần khoảng tứ phân vị. */
  readonly outliers?: readonly number[];
}

export interface BoxPlotData {
  /** Tên đại lượng ở trục ngang, kèm đơn vị. */
  readonly xLabel?: string;
  /** Tên đại lượng ở trục đứng, kèm đơn vị. */
  readonly yLabel?: string;
  readonly groups: readonly BoxPlotGroup[];
  readonly orientation?: 'vertical' | 'horizontal';
  readonly domain?: readonly [number, number];
  readonly showOutliers?: boolean;
  readonly showMean?: boolean;
  readonly referenceLine?: number;
  readonly highlightGroupId?: string;
}

export interface BoxPlotViewProps extends DomainVisualBaseProps, BoxPlotData {}
