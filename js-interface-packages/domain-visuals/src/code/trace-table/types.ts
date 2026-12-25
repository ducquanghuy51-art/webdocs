import type { DomainVisualBaseProps } from '../../theme.js';

export interface TraceTableStep {
  readonly step: number | string;
  readonly values: Readonly<Record<string, string | number>>;
}

export interface TraceTableViewProps extends DomainVisualBaseProps {
  readonly columns: readonly string[];
  readonly steps: readonly TraceTableStep[];
}
