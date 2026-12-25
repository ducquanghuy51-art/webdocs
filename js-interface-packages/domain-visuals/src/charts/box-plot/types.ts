import type { DomainVisualBaseProps } from '../../theme.js';

export interface BoxPlotGroup {
  readonly id?: string;
  readonly label: string;
  readonly min: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  readonly max: number;
  readonly mean?: number;
  readonly outliers?: readonly number[];
}

export interface BoxPlotViewProps extends DomainVisualBaseProps {
  readonly groups: readonly BoxPlotGroup[];
  readonly orientation?: 'vertical' | 'horizontal';
  readonly domain?: readonly [number, number];
  readonly showOutliers?: boolean;
  readonly showMean?: boolean;
  readonly referenceLine?: number;
  readonly highlightGroupId?: string;
}
