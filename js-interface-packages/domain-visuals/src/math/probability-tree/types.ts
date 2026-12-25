import type { DomainVisualBaseProps } from '../../theme.js';

export interface ProbabilityTreeNode {
  readonly id: string;
  /** Tên biến cố của nhánh đi vào nút. */
  readonly label: string;
  /** Kết cục ghi sau tên biến cố ở lá, ví dụ `P(A∩B)=0.42`. */
  readonly outcome?: string;
  /** Xác suất có điều kiện của nhánh đi vào nút: `0.6`, `0,6`, `1/3`, `60%` hoặc theo tham số `p`. */
  readonly probability?: string;
  readonly children?: readonly ProbabilityTreeNode[];
  /** Nhấn mạnh nút và nhánh đi vào nó. */
  readonly emphasis?: boolean;
}

export interface ProbabilityTreeData {
  readonly root: ProbabilityTreeNode;
  /** `horizontal` (mặc định): gốc bên trái; `vertical`: gốc ở trên. */
  readonly orientation?: 'horizontal' | 'vertical';
}

export interface ProbabilityTreeViewProps extends DomainVisualBaseProps, ProbabilityTreeData {}
