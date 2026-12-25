import type { DomainVisualBaseProps } from '../../theme.js';

export interface ContingencyTableViewProps extends DomainVisualBaseProps {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  /** counts[r][c] — tần số quan sát. */
  readonly counts: readonly (readonly number[])[];
  readonly expected?: readonly (readonly number[])[];
  readonly showMarginals?: boolean;
  readonly highlightCell?: readonly [number, number];
}
