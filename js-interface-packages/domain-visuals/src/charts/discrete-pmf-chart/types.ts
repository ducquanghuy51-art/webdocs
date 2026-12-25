import type { DomainVisualBaseProps } from '../../theme.js';

export interface PmfPoint {
  readonly k: number | string;
  readonly probability: number;
}

export interface DiscretePMFChartData {
  readonly points: readonly PmfPoint[];
  /** Các k được tô nhấn (vd. biến cố cần tính xác suất). */
  readonly highlightKs?: readonly (number | string)[];
  readonly showCumulative?: boolean;
  readonly expectedValue?: number;
  readonly variance?: number;
  /** Xác suất của phần đuôi không vẽ, ví dụ phân phối Poisson cắt ở k lớn. */
  readonly tailProbability?: number;
}

export interface DiscretePMFChartViewProps extends DomainVisualBaseProps, DiscretePMFChartData {}
