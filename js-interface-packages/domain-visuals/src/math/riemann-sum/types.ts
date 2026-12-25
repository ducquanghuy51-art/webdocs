import type { DomainVisualBaseProps } from '../../theme.js';

export type RiemannRule = 'left' | 'right' | 'midpoint' | 'trapezoid';

export interface RiemannSumData {
  /** Hàm số: một hàm JavaScript, hoặc biểu thức theo `x` như `x^2 - 1`. */
  readonly fn: ((x: number) => number) | string;
  readonly a: number;
  readonly b: number;
  /** Số đoạn chia đều. */
  readonly n: number;
  /** Cách lấy chiều cao mỗi đoạn; mặc định `left`. */
  readonly rule?: RiemannRule;
  /** Giá trị đúng của tích phân, được tính lại để đối chiếu. */
  readonly exactValue?: number;
}

export interface RiemannSumViewProps extends DomainVisualBaseProps, RiemannSumData {}
