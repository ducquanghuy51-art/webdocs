import type { DomainVisualBaseProps } from '../../theme.js';

export interface TitrationPoint {
  readonly volumeMl: number;
  readonly ph: number;
}

/** Chất cần chuẩn độ viết trước, dung dịch chuẩn viết sau. */
export const TITRATION_KINDS = [
  'strong-acid-strong-base',
  'weak-acid-strong-base',
  'strong-base-strong-acid',
  'weak-base-strong-acid',
] as const;
export type TitrationKind = (typeof TITRATION_KINDS)[number];

export interface TitrationSetup {
  readonly kind: TitrationKind;
  /** Thể tích dung dịch cần chuẩn độ. */
  readonly analyteVolumeMl: number;
  readonly analyteConcentrationM: number;
  readonly titrantConcentrationM: number;
  /** Của acid yếu, hoặc của acid liên hợp khi chuẩn độ base yếu. */
  readonly pKa?: number;
  /** Thể tích dung dịch chuẩn ở cuối trục; mặc định gấp đôi thể tích tương đương. */
  readonly maxTitrantVolumeMl?: number;
}

export interface EquivalencePoint {
  readonly volumeMl: number;
  readonly ph: number;
  readonly label?: string;
}

/** Khai đúng một trong hai: `setup` để tính đường cong, hoặc `points` là số liệu đã có. */
export interface TitrationBenchData {
  readonly setup?: TitrationSetup;
  readonly points?: readonly TitrationPoint[];
  /** Với `setup` thì hình tự tính; chỉ ghi khi muốn đổi tên điểm. */
  readonly equivalencePoint?: EquivalencePoint;
}

export interface TitrationBenchViewProps extends DomainVisualBaseProps, TitrationBenchData {}
