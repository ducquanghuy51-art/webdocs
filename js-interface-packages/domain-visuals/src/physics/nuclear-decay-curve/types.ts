import type { DomainVisualBaseProps } from '../../theme.js';

export interface NuclearDecayCurveViewProps extends DomainVisualBaseProps {
  readonly halfLife: number;
  readonly initialAmount?: number;
  readonly unit?: string;
  readonly timeUnit?: string;
  readonly maxHalfLives?: number;
}
