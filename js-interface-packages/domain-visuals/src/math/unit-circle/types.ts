import type { DomainVisualBaseProps } from '../../theme.js';

export interface UnitCircleData {
  /** Góc lượng giác tính bằng độ; số âm quay theo chiều kim đồng hồ. */
  readonly angleDeg: number;
  readonly showSin?: boolean;
  readonly showCos?: boolean;
  readonly showTan?: boolean;
  /** Vẽ thêm trục côtang (đường thẳng y = 1) và đoạn cot θ. */
  readonly showCotAxis?: boolean;
  /** Nhãn góc thay cho `θ = …°`, ví dụ `\frac{\pi}{3}`. */
  readonly angleLabel?: string;
  readonly pointLabel?: string;
  /** Các góc đặc biệt đánh dấu trên đường tròn, tính bằng độ. */
  readonly specialAngles?: readonly number[];
}

export interface UnitCircleViewProps extends DomainVisualBaseProps, UnitCircleData {}
