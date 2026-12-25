export type SyntaxTokenType =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'number'
  | 'comment'
  | 'type'
  | 'function'
  | 'operator'
  | 'punctuation';

export interface SyntaxToken {
  type: SyntaxTokenType;
  value: string;
}

export type CodeDiffLineKind = 'context' | 'added' | 'removed';

export interface CodeDiffLine {
  kind: CodeDiffLineKind;
  oldLineNumber: number | null;
  newLineNumber: number | null;
  text: string;
}

export interface CodeDiffSummary {
  lines: CodeDiffLine[];
  addedCount: number;
  removedCount: number;
  unchangedCount: number;
}

export type TerminalLineKind = 'command' | 'stdout' | 'stderr' | 'success' | 'info';

export interface TerminalLine {
  kind: TerminalLineKind;
  text: string;
  /** Optional prompt override for command lines (defaults to `$`). */
  prompt?: string;
  /** Optional 1-based step index when `stepSync` is enabled. */
  step?: number;
}
