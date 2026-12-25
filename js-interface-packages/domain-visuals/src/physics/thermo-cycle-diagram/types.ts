import type { DomainVisualBaseProps } from '../../theme.js';

export type ThermoProcessKind = 'isobaric' | 'isochoric' | 'isothermal' | 'adiabatic' | 'polytropic' | 'linear';

export interface ThermoStatePoint {
  readonly label: string;
  readonly volume: number;
  readonly pressure: number;
  /**
   * Quá trình đi từ trạng thái này sang trạng thái kế tiếp (trạng thái cuối nối về trạng thái đầu).
   * Bỏ trống thì suy từ số liệu: đẳng tích, đẳng áp, đẳng nhiệt (PV không đổi), còn lại là đoạn thẳng.
   */
  readonly nextProcess?: ThermoProcessKind;
}

export interface ThermoCycleDiagramData {
  readonly states: readonly ThermoStatePoint[];
  readonly cycleLabel?: string;
  readonly pressureUnit?: string;
  readonly volumeUnit?: string;
}

export interface ThermoCycleDiagramViewProps extends DomainVisualBaseProps, ThermoCycleDiagramData {}
