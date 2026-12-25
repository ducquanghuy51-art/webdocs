import type { DomainVisualBaseProps } from '../../theme.js';

export interface HistogramBin {
  readonly label: string;
  readonly count: number;
}

export interface HistogramViewProps extends DomainVisualBaseProps {
  readonly bins: readonly HistogramBin[];
  readonly showPolygon?: boolean;
  readonly showOgive?: boolean;
  readonly highlightBins?: readonly number[];
}
