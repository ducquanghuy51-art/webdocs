import type { DomainVisualBaseProps } from '../../theme.js';

export interface GraphNodeItem {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  /** Tên ghi trong đỉnh; bỏ trống thì ghi `id`. */
  readonly label?: string;
  readonly emphasis?: boolean;
}

export interface GraphEdgeItem {
  readonly from: string;
  readonly to: string;
  readonly weight?: string | number;
  readonly directed?: boolean;
  readonly emphasis?: boolean;
}

export interface GraphCanvasData {
  readonly nodes: readonly GraphNodeItem[];
  readonly edges: readonly GraphEdgeItem[];
}

export interface GraphCanvasViewProps extends DomainVisualBaseProps, GraphCanvasData {}
