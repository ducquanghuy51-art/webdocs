import type { DomainVisualBaseProps } from '../../theme.js';

export interface PhaseDiagramPTViewProps extends DomainVisualBaseProps {
  /** Điểm ba (T, P) theo thang chuẩn hóa 0..1. */
  readonly triplePoint: { readonly t: number; readonly p: number; readonly label?: string };
  /** Điểm tới hạn (T, P) theo thang chuẩn hóa 0..1. */
  readonly criticalPoint: { readonly t: number; readonly p: number; readonly label?: string };
  /** Nhiệt độ nóng chảy ở áp suất p=1 (chuẩn hóa), tạo độ nghiêng đường nóng chảy. */
  readonly meltingTopT?: number;
  readonly substance?: string;
  /** Điểm trạng thái đang xét (chuẩn hóa 0..1). */
  readonly state?: { readonly t: number; readonly p: number; readonly label?: string };
}
