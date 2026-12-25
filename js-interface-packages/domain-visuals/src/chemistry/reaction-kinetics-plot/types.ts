import type { DomainVisualBaseProps } from '../../theme.js';

export interface KineticsPoint {
  readonly time: number;
  readonly concentration: number;
}

export interface KineticsSeries {
  readonly label: string;
  readonly points: readonly KineticsPoint[];
}

export type ReactionOrder = 0 | 1 | 2;

export interface ReactionKineticsPlotData {
  readonly series: readonly KineticsSeries[];
  /** Ví dụ `k = 0,231 s⁻¹`. */
  readonly rateConstantLabel?: string;
  /** Bậc phản ứng theo chất đầu tiên có nồng độ giảm trong `series`. */
  readonly order?: ReactionOrder;
  /** Chu kì bán hủy: thời gian để nồng độ đầu của chất đó giảm còn một nửa. */
  readonly halfLife?: number;
  readonly timeUnit?: string;
}

export interface ReactionKineticsPlotViewProps extends DomainVisualBaseProps, ReactionKineticsPlotData {}
