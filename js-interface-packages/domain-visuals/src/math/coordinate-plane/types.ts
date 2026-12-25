import type { DomainVisualBaseProps } from '../../theme.js';

export interface CoordinateCurveItem {
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly color?: string;
  readonly label?: string;
}

export interface CoordinatePlaneViewProps extends DomainVisualBaseProps {
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly curves: readonly CoordinateCurveItem[];
  readonly points?: readonly { readonly x: number; readonly y: number; readonly label?: string }[];
}
