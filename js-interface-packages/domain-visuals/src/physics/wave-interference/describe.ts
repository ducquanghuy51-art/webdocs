import { formatNumberVi } from '../shared/quantity-text.js';
import { interferenceText, phaseText, wavesOf } from './model.js';
import type { WaveInterferenceData } from './types.js';

export function describeWaveInterference(data: WaveInterferenceData): string {
  const { amplitude1, amplitude2, wavelength1, wavelength2, phaseShift } = wavesOf(data);
  const wave = (name: string, a: number, length: number) => `${name} biên độ ${formatNumberVi(a)}, bước sóng ${formatNumberVi(length)}`;
  return `Chồng chất hai sóng hình sin: ${wave('sóng 1', amplitude1, wavelength1)}; ${wave('sóng 2', amplitude2, wavelength2)}; ${wavelength1 === wavelength2 ? '' : 'tại x = 0, '}sóng 2 lệch pha ${phaseText(phaseShift)} so với sóng 1. ${interferenceText(data)}.`;
}
