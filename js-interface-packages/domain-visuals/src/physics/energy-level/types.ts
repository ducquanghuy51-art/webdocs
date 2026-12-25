import type { DomainVisualBaseProps } from '../../theme.js';

export interface EnergyLevelItem {
  /** Tên mức, ví dụ "n = 1". */
  readonly label: string;
  readonly energyEv: number;
}

export interface EnergyLevelTransition {
  /** Vị trí của mức đầu và mức cuối trong `levels`, đếm từ 0. */
  readonly fromIndex: number;
  readonly toIndex: number;
  /** Ghi năng lượng (eV) hoặc bước sóng (nm) thì phải khớp hiệu hai mức. */
  readonly label?: string;
}

export interface EnergyLevelData {
  readonly levels: readonly EnergyLevelItem[];
  readonly transitions?: readonly EnergyLevelTransition[];
}

export interface EnergyLevelViewProps extends DomainVisualBaseProps, EnergyLevelData {}
