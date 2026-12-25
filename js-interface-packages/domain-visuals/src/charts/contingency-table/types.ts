import type { DomainVisualBaseProps } from '../../theme.js';

export interface ContingencyTableData {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  /** counts[r][c] — tần số quan sát. */
  readonly counts: readonly (readonly number[])[];
  /** Tần số kỳ vọng khi hai biến độc lập. */
  readonly expected?: readonly (readonly number[])[];
  readonly showMarginals?: boolean;
  readonly highlightCell?: readonly number[];
}

export interface ContingencyTableViewProps extends DomainVisualBaseProps, ContingencyTableData {}
