import type { DomainVisualBaseProps } from '../../theme.js';

export interface PieDonutSlice {
  readonly label: string;
  readonly value: number;
  readonly color?: string;
}

export interface PieDonutChartViewProps extends DomainVisualBaseProps {
  readonly slices: readonly PieDonutSlice[];
  readonly innerRadiusRatio?: number;
  readonly centerLabel?: string;
}
