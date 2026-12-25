import type { DomainVisualBaseProps } from '../../theme.js';

export interface GraphNodeItem {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
  readonly highlight?: boolean;
}

export interface GraphEdgeItem {
  readonly from: string;
  readonly to: string;
  readonly weight?: string | number;
  readonly directed?: boolean;
  readonly highlight?: boolean;
}

export interface GraphCanvasViewProps extends DomainVisualBaseProps {
  readonly nodes: readonly GraphNodeItem[];
  readonly edges: readonly GraphEdgeItem[];
}
