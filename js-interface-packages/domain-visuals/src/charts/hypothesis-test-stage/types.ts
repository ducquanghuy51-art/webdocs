import type { DomainVisualBaseProps } from '../../theme.js';

export interface HypothesisTestStageViewProps extends DomainVisualBaseProps {
  readonly h0?: string;
  readonly h1?: string;
  readonly statisticLabel?: string;
  readonly statisticValue: number;
  /** Giá trị tới hạn dương (kiểm định hai phía dùng ±critical). */
  readonly criticalValue: number;
  readonly pValue?: number;
  readonly alpha?: number;
  readonly tails?: 'two' | 'right' | 'left' | 'two-tailed' | 'right-tailed' | 'left-tailed';
}
