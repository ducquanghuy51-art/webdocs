import type { DomainVisualBaseProps } from '../../theme.js';

export interface PeriodicHighlightElement {
  readonly symbol: string;
  readonly atomicNumber: number;
  /** Nhóm 1–18; lanthanide và actinide ghi nhóm 3. */
  readonly group: number;
  readonly period: number;
  /** Ghi chú in ở phần chú giải của bảng. */
  readonly label?: string;
}

export interface PeriodicTableHighlightData {
  readonly highlighted: readonly PeriodicHighlightElement[];
}

export interface PeriodicTableHighlightViewProps extends DomainVisualBaseProps, PeriodicTableHighlightData {}
