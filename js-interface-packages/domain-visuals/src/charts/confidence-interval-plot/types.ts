import type { DomainVisualBaseProps } from '../../theme.js';

export interface ConfidenceIntervalItem {
  readonly label: string;
  readonly estimate: number;
  readonly lower: number;
  readonly upper: number;
}

export interface ConfidenceIntervalPlotViewProps extends DomainVisualBaseProps {
  readonly intervals: readonly ConfidenceIntervalItem[];
  /** Giá trị tham chiếu (vd. giá trị H0 hoặc tham số thật). */
  readonly referenceValue?: number;
  readonly confidenceLabel?: string;
  readonly domain?: readonly [number, number];
}
