import type { DomainVisualBaseProps } from '../../theme.js';

export interface GeometryPoint {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
}

export interface GeometryCanvasViewProps extends DomainVisualBaseProps {
  readonly points: readonly GeometryPoint[];
  readonly segments?: readonly { readonly from: string; readonly to: string; readonly dashed?: boolean }[];
  readonly circles?: readonly { readonly cx: number; readonly cy: number; readonly r: number }[];
  readonly polygons?: readonly { readonly points: readonly string[]; readonly fill?: string }[];
}
