import type { DomainVisualBaseProps } from '../../theme.js';

export interface HeatmapMatrixViewProps extends DomainVisualBaseProps {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  readonly values: readonly (readonly number[])[];
  readonly min?: number;
  readonly max?: number;
}
