import type { DomainVisualBaseProps } from '../../theme.js';

export interface ScatterPoint {
  readonly x: number;
  readonly y: number;
}

export interface ScatterRegressionViewProps extends DomainVisualBaseProps {
  readonly points: readonly ScatterPoint[];
  readonly slope?: number;
  readonly intercept?: number;
  readonly rSquared?: number;
  readonly showEquation?: boolean;
  readonly showR2?: boolean;
  readonly showResiduals?: boolean;
}
