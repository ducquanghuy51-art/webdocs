import type { DomainVisualBaseProps } from '../../theme.js';

export type SummaryMeasure = 'count' | 'mean' | 'median' | 'stdDev' | 'variance' | 'min' | 'max' | 'other';

export interface SummaryStatItem {
  readonly label: string;
  readonly value: number | string;
  readonly unit?: string;
  /**
   * Đại lượng mà chỉ số biểu diễn; bỏ trống thì suy từ tên quen dùng như "Trung bình", "x̄", "s".
   * Có `data` thì mọi chỉ số là số phải nhận ra được; `other` là đại lượng không đối chiếu với số liệu.
   */
  readonly measure?: SummaryMeasure;
}

export interface SummaryStatsPanelData {
  readonly stats: readonly SummaryStatItem[];
  /** Số liệu gốc; có thì mọi đại lượng nhận biết được phải khớp. */
  readonly data?: readonly number[];
  /** Phương sai và độ lệch chuẩn chia cho n hay n − 1; bắt buộc khi bảng có hai đại lượng này. */
  readonly divisor?: 'n' | 'n-1';
  readonly columns?: number;
  readonly subtitle?: string;
}

export interface SummaryStatsPanelViewProps extends DomainVisualBaseProps, SummaryStatsPanelData {}
