import type { DomainVisualBaseProps } from '../../theme.js';

export type CircuitElementKind = 'source' | 'ac-source' | 'resistor' | 'capacitor' | 'inductor' | 'switch';

export interface CircuitElement {
  readonly id: string;
  readonly kind: CircuitElementKind;
  /** Ký hiệu, ví dụ "R₁". */
  readonly label: string;
  /** Giá trị kèm đơn vị, ví dụ "4 Ω". */
  readonly value?: string;
  /** Chỉ dùng cho khóa; mặc định là đóng. */
  readonly state?: 'open' | 'closed';
}

export interface ElectricCircuitData {
  /** Các phần tử mắc nối tiếp, theo thứ tự nửa trên rồi nửa dưới, đều từ trái sang phải. */
  readonly elements: readonly CircuitElement[];
  /** Nhãn cạnh mũi tên chiều dòng điện, ví dụ "I" hoặc "I = 2 A". */
  readonly currentLabel?: string;
}

export interface ElectricCircuitViewProps extends DomainVisualBaseProps, ElectricCircuitData {}
