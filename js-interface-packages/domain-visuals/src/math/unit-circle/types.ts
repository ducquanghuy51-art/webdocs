import type { DomainVisualBaseProps } from '../../theme.js';

export interface UnitCircleViewProps extends DomainVisualBaseProps {
  /** Góc hiển thị (độ). Nhân với `progress` để tạo hoạt ảnh quét góc. */
  readonly angleDeg: number;
  readonly showSin?: boolean;
  readonly showCos?: boolean;
  readonly showTan?: boolean;
  readonly showCotAxis?: boolean;
  readonly angleLabel?: string;
  readonly pointLabel?: string;
  readonly specialAngles?: readonly number[];
}
