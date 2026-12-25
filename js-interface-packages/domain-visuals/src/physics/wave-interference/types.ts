import type { DomainVisualBaseProps } from '../../theme.js';

export interface WaveInterferenceData {
  readonly amplitude1?: number;
  readonly amplitude2?: number;
  readonly wavelength1?: number;
  readonly wavelength2?: number;
  /** Độ lệch pha của sóng 2 so với sóng 1 (rad). */
  readonly phaseShift?: number;
}

export interface WaveInterferenceViewProps extends DomainVisualBaseProps, WaveInterferenceData {}
