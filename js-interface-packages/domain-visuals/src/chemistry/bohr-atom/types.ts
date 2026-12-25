import type { DomainVisualBaseProps } from '../../theme.js';

export interface BohrAtomData {
  readonly symbol: string;
  readonly atomicNumber: number;
  /** Số electron từng lớp, từ lớp K trở ra. */
  readonly shells: readonly number[];
  /** Điện tích của ion; bỏ trống là nguyên tử trung hòa. */
  readonly charge?: number;
  readonly condensedNotation?: string;
}

export interface BohrAtomViewProps extends DomainVisualBaseProps, BohrAtomData {}
