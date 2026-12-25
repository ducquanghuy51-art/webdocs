import type { DomainVisualBaseProps } from '../../theme.js';

/** Một điểm trên giản đồ: nhiệt độ `t` và áp suất `p` theo thang 0..1 của hai trục. */
export interface PhasePoint {
  readonly t: number;
  readonly p: number;
  readonly label?: string;
}

export interface PhaseDiagramPTData {
  readonly triplePoint: PhasePoint;
  readonly criticalPoint: PhasePoint;
  /** Nhiệt độ nóng chảy ở mép trên (p = 1). Nhỏ hơn điểm ba thì đường nóng chảy dốc âm, như nước. */
  readonly meltingTopT?: number;
  readonly substance?: string;
  /** Trạng thái đang xét. */
  readonly state?: PhasePoint;
}

export interface PhaseDiagramPTViewProps extends DomainVisualBaseProps, PhaseDiagramPTData {}
