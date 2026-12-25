import type { ReactNode } from 'react';

export interface MarginaliaRowItem {
  id: string;
  /** Main 68% editorial body prose or formula description. */
  body: string;
  /** Optional KaTeX inline/display expression rendered inside the main column. */
  latex?: string;
  /** Optional short marker index (e.g. `"1"`, `"2"` or `"§2.1"`). */
  marker?: string;
  /** Synchronized margin note aligned directly beside the main column row. */
  noteTitle?: string;
  note: string;
}

export type BentoLayoutPreset = 'hero-left' | 'top-banner' | 'four-quad' | 'asymmetric-5';

export interface BentoShowcaseItem {
  id: string;
  eyebrow?: string;
  title: string;
  metric?: string;
  subtitle?: string;
  accent?: boolean;
  /** Optional custom React content rendered inside the Bento tile. */
  content?: ReactNode;
}

export interface BentoCellGeometry {
  colSpan: number;
  rowSpan: number;
}

export interface ArchNodeItem {
  id: string;
  label: string;
  subtitle?: string;
  /** Zero-based architectural tier (0 = Client, 1 = Edge, 2 = Compute, 3 = Storage). */
  layer: number;
  accent?: boolean;
}

export interface ArchEdgeItem {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  step?: number;
}

export interface PositionedArchNode extends ArchNodeItem {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PositionedArchEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  step?: number;
  path: string;
  waypoints: Array<{ x: number; y: number }>;
  labelPos: { x: number; y: number };
}

export interface ArchitectureDagLayout {
  nodes: PositionedArchNode[];
  edges: PositionedArchEdge[];
  layerHeaders: Array<{ layer: number; x: number }>;
}

export interface FormulaExpressionPart {
  /** LaTeX fragment rendered inline as part of the full equation. */
  latex: string;
  /** Optional term ID linking this fragment to an interactive intuition card. */
  termId?: string;
}

export interface FormulaTokenTerm {
  id: string;
  /** Short KaTeX symbol preview shown inside the intuition card header. */
  symbolLatex: string;
  label: string;
  description: string;
  /** Optional explicit palette index (0..4) into `tokens.seriesPalette`. */
  colorIndex?: number;
}
