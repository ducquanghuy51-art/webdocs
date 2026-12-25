import type { DomainVisualBaseProps } from '../../theme.js';

export type HypothesisTails = 'two-tailed' | 'right-tailed' | 'left-tailed';

export interface HypothesisTestStageData {
  readonly h0?: string;
  readonly h1?: string;
  /** Bỏ trống thì viết z, hoặc t khi có `degreesOfFreedom`. */
  readonly statisticLabel?: string;
  readonly statisticValue: number;
  /** Bậc tự do của phân phối Student; bỏ trống thì dùng phân phối chuẩn tắc. */
  readonly degreesOfFreedom?: number;
  readonly alpha?: number;
  readonly tails?: HypothesisTails;
  /** Mốc của miền bác bỏ trên trục: âm khi kiểm định phía trái. Bỏ trống thì hình tự tính. */
  readonly criticalValue?: number;
  /** Bỏ trống thì hình tự tính. */
  readonly pValue?: number;
}

export interface HypothesisTestStageViewProps extends DomainVisualBaseProps, HypothesisTestStageData {}
