import type { DomainVisualBaseProps } from '../../theme.js';

export interface ForceVectorItem {
  readonly label: string;
  readonly angleDeg: number;
  readonly magnitude: number;
  readonly color?: string;
}

export interface ForceVectorViewProps extends DomainVisualBaseProps {
  readonly vectors: readonly ForceVectorItem[];
  readonly bodyLabel?: string;
  readonly showResultant?: boolean;
}
