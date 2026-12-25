import type { FactoredExpression } from '../../contracts/science.js';
import type { DomainVisualBaseProps } from '../../theme.js';
import type { VariationSign } from '../shared/variation-sign.js';

export interface SignTableRow {
  /** Biểu thức của dòng, ví dụ `x - 1`. Dấu được tính lại từ chính nhãn này. */
  readonly label: string;
  /** Dấu xen kẽ khoảng và mốc (`- 0 + + +`), hoặc chỉ dấu của từng khoảng khi có `boundaries`. */
  readonly signs: readonly VariationSign[];
  /** Ký hiệu tại từng mốc: `0`, `||`, hoặc rỗng khi biểu thức khác 0. */
  readonly boundaries?: readonly ('0' | '||' | '')[];
  /** `denominator`: nhân tử ở mẫu. `result`: tích và thương của các dòng trên. */
  readonly role?: 'factor' | 'denominator' | 'result';
  /** Khai biểu thức khi nhãn chỉ là một cái tên, ví dụ `g(x)`. */
  readonly expression?: FactoredExpression;
}

export interface SignTableData {
  readonly xValues: readonly string[];
  readonly rows: readonly SignTableRow[];
  readonly variableLabel?: string;
}

export interface SignTableViewProps extends DomainVisualBaseProps, SignTableData {}
