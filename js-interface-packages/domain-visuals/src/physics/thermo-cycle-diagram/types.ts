import type { DomainVisualBaseProps } from '../../theme.js';

export interface ThermoStatePoint {
  readonly label: string;
  readonly volume: number;
  readonly pressure: number;
}

export interface ThermoCycleDiagramViewProps extends DomainVisualBaseProps {
  readonly states: readonly ThermoStatePoint[];
  readonly cycleLabel?: string;
}
