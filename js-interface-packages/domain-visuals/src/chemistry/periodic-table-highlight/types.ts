import type { DomainVisualBaseProps } from '../../theme.js';

export interface PeriodicHighlightElement {
  readonly symbol: string;
  readonly atomicNumber: number;
  readonly group: number;
  readonly period: number;
  readonly label?: string;
}

export interface PeriodicTableHighlightViewProps extends DomainVisualBaseProps {
  readonly highlighted: readonly PeriodicHighlightElement[];
}
