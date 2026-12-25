import type { DomainVisualBaseProps } from '../../theme.js';

export interface PhasorVectorSpec {
  readonly label: string;
  readonly magnitude: number;
  readonly angleDeg: number;
  readonly color?: string;
  readonly dashed?: boolean;
}

export interface PhasorDiagramViewProps extends DomainVisualBaseProps {
  readonly phasors: readonly PhasorVectorSpec[];
  readonly referenceLabel?: string;
  readonly phaseAngleLabel?: string;
}
