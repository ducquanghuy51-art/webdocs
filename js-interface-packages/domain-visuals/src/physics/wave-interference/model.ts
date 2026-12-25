/** Hai sóng và kiểu giao thoa, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import { formatNumberVi } from '../shared/quantity-text.js';
import type { WaveInterferenceData } from './types.js';

/** Bước sóng dài nhất không quá chừng này lần bước sóng ngắn nhất, để sóng ngắn còn đọc được. */
export const MAX_WAVELENGTH_RATIO = 6;
/** Số chu kì của bước sóng dài hơn nằm trên trục. */
export const PERIODS = 3;

export function wavesOf({ amplitude1 = 1, amplitude2 = 1, wavelength1 = 1, wavelength2 = 1, phaseShift = 0 }: WaveInterferenceData) {
  const span = PERIODS * Math.max(wavelength1, wavelength2);
  return {
    amplitude1,
    amplitude2,
    wavelength1,
    wavelength2,
    phaseShift,
    span,
    y1: (x: number) => amplitude1 * Math.sin((2 * Math.PI * x) / wavelength1),
    y2: (x: number) => amplitude2 * Math.sin((2 * Math.PI * x) / wavelength2 + phaseShift),
  };
}

/** `π/2`, `−3π/4`; góc không phải phân số đơn giản của π thì ghi bằng rađian. */
export function phaseText(phase: number): string {
  if (Math.abs(phase) < 1e-9) return '0';
  for (const parts of [1, 2, 3, 4, 6, 8, 12]) {
    const count = (phase / Math.PI) * parts;
    const whole = Math.round(count);
    if (whole !== 0 && Math.abs(count - whole) < 1e-4) {
      const top = `${whole < 0 ? '−' : ''}${Math.abs(whole) === 1 ? '' : Math.abs(whole)}π`;
      return parts === 1 ? top : `${top}/${parts}`;
    }
  }
  return `${formatNumberVi(phase, 2)} rad`;
}

export function interferenceText(data: WaveInterferenceData): string {
  const { amplitude1, amplitude2, wavelength1, wavelength2, phaseShift } = wavesOf(data);
  if (Math.abs(wavelength1 - wavelength2) > 1e-9) return 'Khác bước sóng: độ lệch pha đổi theo vị trí';
  const total = Math.sqrt(
    Math.max(0, amplitude1 ** 2 + amplitude2 ** 2 + 2 * amplitude1 * amplitude2 * Math.cos(phaseShift)),
  );
  if (amplitude1 > 0 && amplitude2 > 0 && Math.cos(phaseShift) > 1 - 1e-6) return `Cùng pha: tăng cường, A = ${formatNumberVi(total, 2)}`;
  if (amplitude1 > 0 && amplitude2 > 0 && Math.cos(phaseShift) < -1 + 1e-6) {
    return total < 1e-9 ? 'Ngược pha: triệt tiêu' : `Ngược pha: giảm bớt, A = ${formatNumberVi(total, 2)}`;
  }
  return `Biên độ tổng hợp A = ${formatNumberVi(total, 2)}`;
}
