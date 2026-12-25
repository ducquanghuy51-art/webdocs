import type { DomainVisualBaseProps } from '../../theme.js';

export interface KineticsSeries {
  readonly label: string;
  readonly points: readonly { readonly time: number; readonly concentration: number }[];
}

export interface ReactionKineticsPlotViewProps extends DomainVisualBaseProps {
  readonly series: readonly KineticsSeries[];
  readonly rateConstantLabel?: string;
  readonly order?: 0 | 1 | 2;
  readonly halfLife?: number;
  readonly timeUnit?: string;
}
