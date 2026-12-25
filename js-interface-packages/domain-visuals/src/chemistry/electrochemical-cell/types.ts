import type { DomainVisualBaseProps } from '../../theme.js';

export interface ElectrochemicalCellData {
  /** Cực âm, nơi xảy ra sự oxi hóa; ví dụ `Zn | Zn²⁺`. */
  readonly anodeLabel: string;
  /** Cực dương, nơi xảy ra sự khử; ví dụ `Cu²⁺ | Cu`. */
  readonly cathodeLabel: string;
  /** Dung dịch ở ngăn cực âm, ví dụ `ZnSO₄ 1 M`. */
  readonly electrolyteLeft?: string;
  /** Dung dịch ở ngăn cực dương. */
  readonly electrolyteRight?: string;
  /** Thế điện cực chuẩn E° của cực âm. */
  readonly anodePotentialV?: number;
  /** Thế điện cực chuẩn E° của cực dương. */
  readonly cathodePotentialV?: number;
  /** Suất điện động; bỏ trống thì tính từ hai thế điện cực. */
  readonly cellPotentialV?: number;
  readonly saltBridgeLabel?: string;
}

export interface ElectrochemicalCellViewProps extends DomainVisualBaseProps, ElectrochemicalCellData {}
