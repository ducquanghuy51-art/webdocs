import type { DomainVisualBaseProps } from '../../theme.js';

export interface GeometryPoint {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  /** Tên ghi cạnh điểm; bỏ trống thì ghi `id`. */
  readonly label?: string;
}

export interface GeometrySegment {
  readonly from: string;
  readonly to: string;
  readonly dashed?: boolean;
  /** Độ dài hoặc tên đoạn. */
  readonly label?: string;
}

export interface GeometryAngle {
  readonly from: string;
  /** Đỉnh của góc. */
  readonly at: string;
  readonly to: string;
  readonly label?: string;
}

export interface GeometryCanvasData {
  readonly points: readonly GeometryPoint[];
  readonly segments?: readonly GeometrySegment[];
  readonly circles?: readonly { readonly cx: number; readonly cy: number; readonly r: number }[];
  readonly polygons?: readonly { readonly points: readonly string[] }[];
  /** Góc cần đánh dấu; góc vuông tự vẽ thành ô vuông. */
  readonly angles?: readonly GeometryAngle[];
}

export interface GeometryCanvasViewProps extends DomainVisualBaseProps, GeometryCanvasData {}
