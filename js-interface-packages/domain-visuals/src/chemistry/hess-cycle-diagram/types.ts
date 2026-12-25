import type { DomainVisualBaseProps } from '../../theme.js';

export interface HessStepArrow {
  readonly from: number;
  readonly to: number;
  readonly label: string;
  readonly enthalpy?: string;
  readonly highlight?: boolean;
}

export interface HessCycleDiagramViewProps extends DomainVisualBaseProps {
  readonly states: readonly string[];
  readonly steps: readonly HessStepArrow[];
}
