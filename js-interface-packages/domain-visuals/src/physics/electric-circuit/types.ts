import type { DomainVisualBaseProps } from '../../theme.js';

export interface CircuitElement {
  readonly id: string;
  readonly kind: 'source' | 'resistor' | 'capacitor' | 'inductor' | 'switch';
  readonly label: string;
  readonly value?: string;
}

export interface ElectricCircuitViewProps extends DomainVisualBaseProps {
  readonly elements: readonly CircuitElement[];
  readonly currentLabel?: string;
}
