import type { DomainVisualBaseProps } from '../../theme.js';

export interface NumberLineInterval {
  /** Bỏ trống khi khoảng kéo dài tới −∞. */
  readonly start?: number;
  /** Bỏ trống khi khoảng kéo dài tới +∞. */
  readonly end?: number;
  readonly startInclusive?: boolean;
  readonly endInclusive?: boolean;
  readonly label?: string;
}

export interface NumberLinePoint {
  readonly value: number;
  readonly label?: string;
  readonly hollow?: boolean;
}

export interface NumberLineData {
  readonly min: number;
  readonly max: number;
  readonly ticks?: readonly number[];
  readonly intervals?: readonly NumberLineInterval[];
  readonly points?: readonly NumberLinePoint[];
}

export interface NumberLineViewProps extends DomainVisualBaseProps, NumberLineData {}
