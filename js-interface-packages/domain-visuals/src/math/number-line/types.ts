import type { DomainVisualBaseProps } from '../../theme.js';

export interface NumberLineInterval {
  readonly start: number;
  readonly end: number;
  readonly startInclusive?: boolean;
  readonly endInclusive?: boolean;
  readonly label?: string;
}

export interface NumberLineViewProps extends DomainVisualBaseProps {
  readonly min: number;
  readonly max: number;
  readonly ticks?: readonly number[];
  readonly intervals?: readonly NumberLineInterval[];
  readonly points?: readonly { readonly value: number; readonly label?: string; readonly hollow?: boolean }[];
}
