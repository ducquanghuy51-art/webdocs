export interface ProcessFlowStep {
  id: string;
  label: string;
  description?: string;
  meta?: string;
}

export interface HierarchyTreeNode {
  id: string;
  label: string;
  subtitle?: string;
  accent?: boolean;
  children?: HierarchyTreeNode[];
}

export interface PositionedTreeNode {
  id: string;
  label: string;
  subtitle?: string;
  accent?: boolean;
  depth: number;
  x: number;
  y: number;
}

export interface PositionedTreeEdge {
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface HierarchyTreeLayout {
  nodes: PositionedTreeNode[];
  edges: PositionedTreeEdge[];
  maxDepth: number;
}

export interface CycleStageItem {
  id: string;
  label: string;
  detail?: string;
}

export interface RadialPositionedNode {
  index: number;
  x: number;
  y: number;
  angleDeg: number;
}

export interface QuadrantPointItem {
  id: string;
  label: string;
  /** Horizontal coordinate in [0, 100] (left to right). */
  x: number;
  /** Vertical coordinate in [0, 100] (bottom to top). */
  y: number;
  detail?: string;
  highlight?: boolean;
}

export interface VennSetItem {
  id: string;
  label: string;
  items?: string[];
  color?: string;
}

export interface TimelineMilestoneItem {
  id: string;
  date: string;
  title: string;
  detail?: string;
  phase?: string;
  highlight?: boolean;
}

export type ConnectorAnnotationKind = 'straight' | 'curved' | 'elbow' | 'brace';

export interface ConnectorAnnotationItem {
  id: string;
  kind?: ConnectorAnnotationKind;
  from: { x: number; y: number };
  to: { x: number; y: number };
  label?: string;
  labelPosition?: 'start' | 'mid' | 'end';
  arrowEnd?: boolean;
  dotStart?: boolean;
  color?: string;
  step?: number;
}
