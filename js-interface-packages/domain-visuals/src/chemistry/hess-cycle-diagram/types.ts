import type { DomainVisualBaseProps } from '../../theme.js';

export interface HessStepArrow {
  /** Số thứ tự của trạng thái đầu và trạng thái cuối trong `states`, đếm từ 0. */
  readonly from: number;
  readonly to: number;
  /** Tên bước, ví dụ `ΔH₁`. */
  readonly label: string;
  /** Biến thiên enthalpy của bước theo chiều mũi tên. */
  readonly enthalpy?: number;
  /** Làm nổi bước cần chú ý. */
  readonly emphasis?: boolean;
}

export interface HessCycleDiagramData {
  readonly states: readonly string[];
  readonly steps: readonly HessStepArrow[];
  /** Đơn vị chung của mọi `enthalpy`, mặc định `kJ`. */
  readonly enthalpyUnit?: 'kJ' | 'kJ/mol';
}

export interface HessCycleDiagramViewProps extends DomainVisualBaseProps, HessCycleDiagramData {}
