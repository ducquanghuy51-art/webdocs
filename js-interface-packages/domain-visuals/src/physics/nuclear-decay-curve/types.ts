import type { DomainVisualBaseProps } from '../../theme.js';

export interface NuclearDecayCurveData {
  /** Chu kì bán rã T, theo đơn vị `timeUnit`. */
  readonly halfLife: number;
  readonly initialAmount?: number;
  readonly unit?: string;
  readonly timeUnit?: string;
  readonly maxHalfLives?: number;
}

export interface NuclearDecayCurveViewProps extends DomainVisualBaseProps, NuclearDecayCurveData {}
