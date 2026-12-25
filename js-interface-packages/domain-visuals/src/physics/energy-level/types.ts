import type { DomainVisualBaseProps } from '../../theme.js';

export interface EnergyLevelItem {
  readonly label: string;
  readonly energyEv: number;
}

export interface EnergyLevelTransition {
  readonly fromIndex: number;
  readonly toIndex: number;
  readonly label?: string;
}

export interface EnergyLevelViewProps extends DomainVisualBaseProps {
  readonly levels: readonly EnergyLevelItem[];
  readonly transitions?: readonly EnergyLevelTransition[];
}
