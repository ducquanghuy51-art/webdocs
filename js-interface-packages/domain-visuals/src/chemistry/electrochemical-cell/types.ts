import type { DomainVisualBaseProps } from '../../theme.js';

export interface ElectrochemicalCellViewProps extends DomainVisualBaseProps {
  readonly anodeLabel: string;
  readonly cathodeLabel: string;
  readonly electrolyteLeft?: string;
  readonly electrolyteRight?: string;
  readonly cellPotentialV?: number;
  readonly saltBridgeLabel?: string;
}
