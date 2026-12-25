import type { DomainVisualBaseProps } from '../../theme.js';

export interface PmfPoint {
  readonly k: number | string;
  readonly probability: number;
}

export interface DiscretePMFChartViewProps extends DomainVisualBaseProps {
  readonly points: readonly PmfPoint[];
  /** Các k được tô nhấn (vd. biến cố cần tính xác suất). */
  readonly highlightKs?: readonly (number | string)[];
  readonly showCumulative?: boolean;
  readonly expectedValue?: number;
  readonly accentColor?: string;
}
