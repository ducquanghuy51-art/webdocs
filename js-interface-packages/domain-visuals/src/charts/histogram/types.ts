import type { DomainVisualBaseProps } from '../../theme.js';

/** Một lớp [from; to) của mẫu số liệu ghép nhóm. */
export interface HistogramBin {
  readonly from: number;
  readonly to: number;
  /** Tần số, hoặc tần suất nếu mọi lớp cùng ghi tần suất. */
  readonly count: number;
  /** Tên riêng của lớp, viết thay cho hai đầu mút. */
  readonly label?: string;
}

export interface HistogramData {
  /** Tên đại lượng ở trục ngang, kèm đơn vị. */
  readonly xLabel?: string;
  /** Tên đại lượng ở trục đứng, kèm đơn vị. */
  readonly yLabel?: string;
  readonly bins: readonly HistogramBin[];
  /** Đường gấp khúc nối trung điểm cạnh trên của các cột. */
  readonly showPolygon?: boolean;
  /** Đường tần suất tích lũy, đọc theo trục phần trăm bên phải. */
  readonly showOgive?: boolean;
  /** Số thứ tự các lớp được nhấn, đếm từ 0. */
  readonly highlightBins?: readonly number[];
}

export interface HistogramViewProps extends DomainVisualBaseProps, HistogramData {}
