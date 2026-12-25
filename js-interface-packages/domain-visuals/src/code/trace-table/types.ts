import type { DomainVisualBaseProps } from '../../theme.js';

export interface TraceTableStep {
  readonly step: number | string;
  readonly values: Readonly<Record<string, string | number>>;
}

export interface TraceTableData {
  readonly columns: readonly string[];
  readonly steps: readonly TraceTableStep[];
}

export interface TraceTableViewProps extends DomainVisualBaseProps, TraceTableData {}
