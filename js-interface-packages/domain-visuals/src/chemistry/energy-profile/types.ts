import type { DomainVisualBaseProps } from '../../theme.js';

/** Mọi mức năng lượng cùng một đơn vị; Ea luôn tính từ mức CHẤT ĐẦU lên đỉnh. */
export interface EnergyProfileData {
  readonly reactantsEnergy: number;
  /** Đỉnh nằm ở `reactantsEnergy + activationEnergy`. */
  readonly activationEnergy: number;
  readonly productsEnergy: number;
  /** Ea khi có xúc tác, cũng tính từ mức chất đầu; có thì vẽ thêm đường thứ hai. */
  readonly catalyzedActivationEnergy?: number;
  readonly unit?: string;
  readonly reactantsLabel?: string;
  readonly productsLabel?: string;
  readonly transitionLabel?: string;
  readonly activationLabel?: string;
  readonly deltaHLabel?: string;
}

export interface EnergyProfileViewProps extends DomainVisualBaseProps, EnergyProfileData {}
