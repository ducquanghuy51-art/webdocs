import type { DomainVisualBaseProps } from '../../theme.js';

export interface BohrAtomViewProps extends DomainVisualBaseProps {
  readonly symbol: string;
  readonly atomicNumber: number;
  readonly shells: readonly number[];
  readonly condensedNotation?: string;
}
