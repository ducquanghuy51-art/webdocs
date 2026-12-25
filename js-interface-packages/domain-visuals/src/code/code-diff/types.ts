import type { DomainVisualBaseProps } from '../../theme.js';

export interface CodeDiffLine {
  readonly type: 'context' | 'add' | 'remove';
  readonly text: string;
}

export interface CodeDiffData {
  readonly lines: readonly CodeDiffLine[];
  readonly language?: string;
}

export interface CodeDiffViewProps extends DomainVisualBaseProps, CodeDiffData {}
