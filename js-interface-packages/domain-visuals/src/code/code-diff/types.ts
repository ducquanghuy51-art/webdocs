import type { DomainVisualBaseProps } from '../../theme.js';

export interface CodeDiffLine {
  readonly type: 'context' | 'add' | 'remove';
  readonly text: string;
}

export interface CodeDiffViewProps extends DomainVisualBaseProps {
  readonly lines: readonly CodeDiffLine[];
}
