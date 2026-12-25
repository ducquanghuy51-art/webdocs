import type { DomainVisualBaseProps } from '../../theme.js';

export interface WaveInterferenceViewProps extends DomainVisualBaseProps {
  readonly amplitude1?: number;
  readonly amplitude2?: number;
  readonly wavelength1?: number;
  readonly wavelength2?: number;
  /** Độ lệch pha của sóng 2 (rad). */
  readonly phaseShift?: number;
}
