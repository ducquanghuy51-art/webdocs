import type { DomainVisualBaseProps } from '../../theme.js';

export interface TitrationPoint {
  readonly volumeMl: number;
  readonly ph: number;
}

export interface TitrationBenchViewProps extends DomainVisualBaseProps {
  readonly points: readonly TitrationPoint[];
  readonly equivalencePoint?: { readonly volumeMl: number; readonly ph: number; readonly label?: string };
}
