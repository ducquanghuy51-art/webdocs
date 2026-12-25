import type { DomainVisualBaseProps } from '../../theme.js';

export interface CodeWindowViewProps extends DomainVisualBaseProps {
  readonly code: string;
  readonly language?: string;
  readonly highlightLines?: readonly number[];
}
