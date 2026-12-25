import type { DomainVisualBaseProps } from '../../theme.js';

export interface CodeWindowData {
  readonly code: string;
  readonly language?: string;
  readonly highlightLines?: readonly number[];
}

export interface CodeWindowViewProps extends DomainVisualBaseProps, CodeWindowData {}
