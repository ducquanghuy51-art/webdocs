export interface DerivationEquationRow {
  /** Optional left-hand side expression (LaTeX). Leave empty to continue aligned under previous operator. */
  lhs?: string;
  /** Relational operator aligned vertically across rows (e.g. `'='`, `'\\le'`, `'\\implies'`, `'\\approx'`). */
  operator?: string;
  /** Right-hand side LaTeX expression. */
  rhs: string;
  /** Optional concise pedagogical explanation shown on the right column. */
  reason?: string;
  /** Marks this row as the concluding or emphasized result. */
  highlight?: boolean;
}
