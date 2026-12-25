import type { DomainVisualBaseProps } from '../../theme.js';

export interface ConfidenceIntervalItem {
  readonly label: string;
  readonly estimate: number;
  readonly lower: number;
  readonly upper: number;
  /** Sai số chuẩn; có ghi thì hai đầu khoảng được tính lại để kiểm. */
  readonly standardError?: number;
  /** Bậc tự do của phân phối Student; bỏ trống thì dùng phân phối chuẩn tắc. */
  readonly degreesOfFreedom?: number;
}

export interface ConfidenceIntervalPlotData {
  readonly intervals: readonly ConfidenceIntervalItem[];
  /** Giá trị theo giả thuyết H₀. */
  readonly referenceValue?: number;
  /** Độ tin cậy, ví dụ 0.95. */
  readonly confidenceLevel?: number;
  /** Đầu cột số; bỏ trống thì viết theo `confidenceLevel`. */
  readonly confidenceLabel?: string;
  readonly domain?: readonly [number, number];
}

export interface ConfidenceIntervalPlotViewProps extends DomainVisualBaseProps, ConfidenceIntervalPlotData {}
