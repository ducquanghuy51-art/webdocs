export interface PositionedTreeNode {
  id: string;
  badge?: string;
  title: string;
  detail?: string;
  emphasis?: boolean;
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

export interface RadialPositionedNode {
  index: number;
  x: number;
  y: number;
  angleDeg: number;
}
