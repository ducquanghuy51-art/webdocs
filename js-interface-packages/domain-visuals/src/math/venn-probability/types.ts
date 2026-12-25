import type { DomainVisualBaseProps } from '../../theme.js';

export interface VennSetSpec {
  /** Tên biến cố. */
  readonly label: string;
  /** Xác suất hoặc số phần tử của biến cố, ví dụ `P(A)=0.5`. */
  readonly value?: string;
}

export interface VennProbabilityData {
  /** Hai hoặc ba biến cố. */
  readonly sets: readonly VennSetSpec[];
  /** Giá trị của phần giao (ba biến cố: giao của cả ba). */
  readonly intersectionLabel?: string;
  readonly universeLabel?: string;
  /** Gạch chéo phần giao; mặc định `true`. */
  readonly emphasizeIntersection?: boolean;
}

export interface VennProbabilityViewProps extends DomainVisualBaseProps, VennProbabilityData {}
