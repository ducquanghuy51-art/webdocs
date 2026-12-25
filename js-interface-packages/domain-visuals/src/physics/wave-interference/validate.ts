import { expectKnownKeys, expectNumber, expectRecord, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import { MAX_WAVELENGTH_RATIO } from './model.js';
import { waveInterferenceSchema } from './schema.js';
import type { WaveInterferenceData } from './types.js';

const KEYS = waveInterferenceSchema.map(({ name }) => name);

export function validateWaveInterference(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { amplitude1 = 1, amplitude2 = 1, wavelength1 = 1, wavelength2 = 1, phaseShift = 0 } = input;
  for (const [name, value] of [['amplitude1', amplitude1], ['amplitude2', amplitude2]] as const) {
    expectNumber(issues, value, name, { min: 0 });
  }
  for (const [name, value] of [['wavelength1', wavelength1], ['wavelength2', wavelength2]] as const) {
    if (expectNumber(issues, value, name) && value <= 0) issues.push({ path: name, message: 'Bước sóng phải dương.' });
  }
  expectNumber(issues, phaseShift, 'phaseShift', { min: -100, max: 100 });
  if (issues.length > 0) return issues;
  const data = { amplitude1, amplitude2, wavelength1, wavelength2 } as Required<WaveInterferenceData>;
  if (data.amplitude1 + data.amplitude2 === 0) {
    issues.push({ path: 'amplitude1', message: 'Cả hai biên độ bằng 0 nên không có sóng nào để vẽ.' });
  }
  const [short, long] = [Math.min(data.wavelength1, data.wavelength2), Math.max(data.wavelength1, data.wavelength2)];
  if (long / short > MAX_WAVELENGTH_RATIO) {
    issues.push({
      path: data.wavelength1 > data.wavelength2 ? 'wavelength2' : 'wavelength1',
      message: `Hai bước sóng chênh nhau quá ${MAX_WAVELENGTH_RATIO} lần nên sóng ngắn không đọc được.`,
    });
  }
  return issues;
}
