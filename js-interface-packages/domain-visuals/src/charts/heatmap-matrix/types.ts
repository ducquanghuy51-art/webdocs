import type { DomainVisualBaseProps } from '../../theme.js';

export interface HeatmapMatrixData {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  readonly values: readonly (readonly number[])[];
  /** Hai đầu thang màu; bỏ trống thì lấy giá trị nhỏ nhất và lớn nhất của ma trận. */
  readonly min?: number;
  readonly max?: number;
}

export interface HeatmapMatrixViewProps extends DomainVisualBaseProps, HeatmapMatrixData {}
