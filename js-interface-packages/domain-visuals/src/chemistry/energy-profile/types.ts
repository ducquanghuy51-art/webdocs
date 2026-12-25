import type { DomainVisualBaseProps } from '../../theme.js';

export interface EnergyProfileViewProps extends DomainVisualBaseProps {
  readonly reactantsEnergy: number;
  readonly activationEnergy: number;
  readonly productsEnergy: number;
  readonly reactantsLabel?: string;
  readonly productsLabel?: string;
  readonly deltaHLabel?: string;
}
