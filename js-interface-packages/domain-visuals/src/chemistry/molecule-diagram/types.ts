import type { DomainVisualBaseProps } from '../../theme.js';

export interface MoleculeAtomNode {
  readonly id: string;
  /** Ký hiệu nguyên tố hoặc nhóm nguyên tử: `O`, `CH₃`, `NH3`. */
  readonly element: string;
  readonly x: number;
  readonly y: number;
  /** Điện tích hình thức: `+`, `−`, `2+`. */
  readonly charge?: string;
  /** Điện tích riêng phần của liên kết phân cực. */
  readonly polarity?: 'delta+' | 'delta-';
  readonly emphasis?: boolean;
}

export interface MoleculeBondEdge {
  readonly id?: string;
  readonly from: string;
  readonly to: string;
  readonly order?: 1 | 2 | 3;
  readonly label?: string;
  /** Liên kết yếu hoặc đang hình thành (liên kết hydrogen), không tính vào hóa trị. */
  readonly dashed?: boolean;
}

export interface MoleculeDiagramBond extends MoleculeBondEdge {
  /** Hướng trong không gian, đầu nhọn ở `from`: `wedge` hướng về người xem, `hash` hướng ra sau. */
  readonly stereo?: 'wedge' | 'hash';
}

export interface MoleculeDiagramData {
  readonly atoms: readonly MoleculeAtomNode[];
  readonly bonds: readonly MoleculeDiagramBond[];
}

export interface MoleculeDiagramViewProps extends DomainVisualBaseProps, MoleculeDiagramData {}
