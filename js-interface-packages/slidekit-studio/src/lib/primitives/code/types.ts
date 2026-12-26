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

export type DiffCodeMode = 'unified' | 'split';

export interface DiffCodeBlockProps {
  /** Original code version (before change). Used with `afterCode` unless `lines` is provided. */
  beforeCode?: string;
  /** Updated code version (after change). Used with `beforeCode` unless `lines` is provided. */
  afterCode?: string;
  /** Optional precomputed diff lines overriding `beforeCode`/`afterCode`. */
  lines?: CodeDiffLine[];
  /** Layout mode: `'unified'` stacked diff or `'split'` side-by-side comparison. Defaults to `'unified'`. */
  mode?: DiffCodeMode;
  /** Optional filename header (e.g., `"attention.ts"`). */
  filename?: string;
  /** Optional language for syntax highlighting (e.g., `"typescript"`, `"python"`, `"sql"`). */
  language?: string;
  /** Column heading for before side in split mode. Defaults to `"Trước"`. */
  beforeLabel?: string;
  /** Column heading for after side in split mode. Defaults to `"Sau"`. */
  afterLabel?: string;
  /** Starting 1-based line number. Defaults to `1`. */
  startLine?: number;
  /** Enables pure-TS syntax token coloring inside diff rows. Defaults to `true`. */
  syntaxHighlight?: boolean;
  /** Shows clean unboxed `+added / -removed` counts in header. Defaults to `true`. */
  showStats?: boolean;
  /** Syncs focus with `StepContext`: Step 1 highlights removals (`-`), Step 2 highlights additions (`+`). */
  stepSync?: boolean;
  /** Optional explicit step override (`0` overview, `1` focus removed, `2` focus added). */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all diff lines without dimming for print/PDF export. */
  printMode?: boolean;
  /** Optional wrapper classes. */
  className?: string;
}

export interface TerminalBlockProps {
  /** Structured terminal interaction lines (commands, stdout, stderr, success, info). */
  entries?: TerminalLine[];
  /** Shorthand single command when `entries` is omitted. */
  command?: string;
  /** Shorthand output text (newline-separated) paired with `command`. */
  output?: string;
  /** Optional window title (e.g., `"Benchmark Suite"`). */
  title?: string;
  /** Working directory displayed in the minimalist header (e.g., `"~/slide-kit"`). */
  cwd?: string;
  /** Shell label (e.g., `"zsh"`, `"bash"`, `"python"`). Defaults to `"zsh"`. */
  shell?: string;
  /** Optional process exit code rendered as explicit unboxed status text (`exit 0` or `exit 1`). */
  exitCode?: number;
  /** Displays a subtle CAD block cursor at the end of the active command. Defaults to `true`. */
  showCursor?: boolean;
  /** Synchronizes entry reveal with `StepContext` based on each entry's `step` property. */
  stepSync?: boolean;
  /** Optional explicit step override for standalone labs. */
  activeStep?: number;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Reveals all terminal entries immediately for print/PDF export. */
  printMode?: boolean;
  /** Optional wrapper classes. */
  className?: string;
}
