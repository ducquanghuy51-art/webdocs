import type { DomainVisualBaseProps } from '../../theme.js';

export interface RayOpticsBenchData {
  /** Tiêu cự: dương với thấu kính hội tụ, âm với thấu kính phân kỳ. */
  readonly focalLength: number;
  /** Khoảng cách từ vật thật tới thấu kính, cùng đơn vị với tiêu cự. */
  readonly objectDistance: number;
  /** Chiều cao vật; âm khi vật nằm dưới trục chính. */
  readonly objectHeight: number;
  /** Bỏ trống thì suy từ dấu của tiêu cự. */
  readonly lensKind?: 'converging' | 'diverging';
  /** Đơn vị độ dài in ở dòng số liệu, ví dụ "cm". */
  readonly unit?: string;
}

export interface RayOpticsBenchViewProps extends DomainVisualBaseProps, RayOpticsBenchData {}
