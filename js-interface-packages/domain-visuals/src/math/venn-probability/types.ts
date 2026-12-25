import type { DomainVisualBaseProps } from '../../theme.js';

export interface VennSetSpec {
  readonly label: string;
  readonly value?: string;
  readonly color?: string;
}

export interface VennProbabilityViewProps extends DomainVisualBaseProps {
  readonly sets: readonly VennSetSpec[];
  readonly intersectionLabel?: string;
  readonly universeLabel?: string;
  readonly highlightIntersection?: boolean;
}
