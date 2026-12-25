import type { DomainFieldSpec } from '../../schemas/index.js';

export const waveInterferenceSchema: readonly DomainFieldSpec[] = [
  { name: 'amplitude1', kind: 'number', required: false },
  { name: 'amplitude2', kind: 'number', required: false },
  { name: 'wavelength1', kind: 'number', required: false },
  { name: 'wavelength2', kind: 'number', required: false },
  { name: 'phaseShift', kind: 'number', required: false },
];
