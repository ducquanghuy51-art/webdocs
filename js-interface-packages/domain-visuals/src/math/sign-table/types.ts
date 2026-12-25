import type { DomainVisualBaseProps } from '../../theme.js';
import type { VariationSign } from '../shared/variation-sign.js';

export interface SignTableRow {
  readonly label: string;
  readonly signs: readonly VariationSign[];
  readonly boundaries?: readonly ('0' | '||' | '')[];
}

export interface SignTableViewProps extends DomainVisualBaseProps {
  readonly xValues: readonly string[];
  readonly rows: readonly SignTableRow[];
  readonly variableLabel?: string;
}
