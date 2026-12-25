import type { DomainVisualBaseProps } from '../../theme.js';

export interface RiemannSumViewProps extends DomainVisualBaseProps {
  /** Hàm số cần lấy tích phân (dùng giá trị số, không eval chuỗi). */
  readonly fn: (x: number) => number;
  readonly a: number;
  readonly b: number;
  readonly n: number;
  readonly rule?: 'left' | 'right' | 'midpoint';
  readonly exactValue?: number;
}
