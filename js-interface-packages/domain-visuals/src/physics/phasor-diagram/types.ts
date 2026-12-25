import type { DomainVisualBaseProps } from '../../theme.js';

export interface PhasorVectorSpec {
  readonly label: string;
  readonly magnitude: number;
  /** Góc so với trục chuẩn, ngược chiều kim đồng hồ là dương. */
  readonly angleDeg: number;
  readonly dashed?: boolean;
  /** Vectơ này là tổng của các vectơ còn lại. */
  readonly resultant?: boolean;
}

export interface PhasorDiagramData {
  readonly phasors: readonly PhasorVectorSpec[];
  readonly referenceLabel?: string;
  readonly phaseAngleLabel?: string;
}

export interface PhasorDiagramViewProps extends DomainVisualBaseProps, PhasorDiagramData {}
