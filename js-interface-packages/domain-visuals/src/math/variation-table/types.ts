import type { DomainVisualBaseProps } from '../../theme.js';
import type { VariationSign } from '../shared/variation-sign.js';

export interface VariationExtrema {
  readonly index: number;
  readonly value: string;
  readonly kind?: 'max' | 'min' | 'asymptote' | 'point';
}

export interface VariationTableViewProps extends DomainVisualBaseProps {
  readonly xValues: readonly string[];
  readonly derivativeSigns: readonly VariationSign[];
  readonly yValues: readonly string[];
  readonly variableLabel?: string;
  readonly derivativeLabel?: string;
  readonly functionLabel?: string;
  readonly extrema?: readonly VariationExtrema[];
  readonly highlightColumn?: number;
}
