import type { DomainVisualBaseProps } from '../../theme.js';
import type { VariationSign } from '../shared/variation-sign.js';

export interface VariationTableData {
  /** Các mốc trên hàng x, tăng dần: `−∞`, `-1`, `1/2`, `√2`, `+∞`. */
  readonly xValues: readonly string[];
  /** Dấu xen kẽ khoảng và mốc (`+ 0 − 0 +`), hoặc chỉ ghi dấu của từng khoảng (`+ − +`). */
  readonly derivativeSigns: readonly VariationSign[];
  /** Giá trị tại từng mốc. Nơi hàm không xác định ghi giới hạn hai bên: `-∞ || +∞`. */
  readonly yValues: readonly string[];
  readonly variableLabel?: string;
  readonly derivativeLabel?: string;
  readonly functionLabel?: string;
  /** Mốc cần nhấn, đếm từ 0. */
  readonly highlightColumn?: number;
}

export interface VariationTableViewProps extends DomainVisualBaseProps, VariationTableData {}
