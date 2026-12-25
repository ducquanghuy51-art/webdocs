import type { DomainVisualBaseProps } from '../../theme.js';

export interface MoleculeAtomNode {
  readonly id: string;
  readonly element: string;
  readonly x: number;
  readonly y: number;
  readonly charge?: string;
  readonly highlight?: boolean;
}

export interface MoleculeBondEdge {
  readonly from: string;
  readonly to: string;
  readonly order?: 1 | 2 | 3;
}

export interface MoleculeDiagramViewProps extends DomainVisualBaseProps {
  readonly atoms: readonly MoleculeAtomNode[];
  readonly bonds: readonly MoleculeBondEdge[];
}
