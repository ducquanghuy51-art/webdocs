import { MEDIUM_TUNING_LIMITS, type InterfaceMedium } from '@webdocs/scene-renderer/theme';
import type { ResolvedTheme } from '../../theme.js';

/** Bề rộng nhỏ nhất và lớn nhất khi người soạn không đặt `width`, theo khung của từng phương tiện. */
const FRAME_WIDTHS: Readonly<Record<InterfaceMedium, readonly [number, number]>> = {
  video: [960, 1600],
  slide: [640, 1120],
  book: [640, 720],
};

/** Bề rộng một ký tự của phông đơn cách, tính theo cỡ chữ. */
const MONO_ADVANCE = 0.6;
export const TAB_SIZE = 4;

/** Số ô chữ đơn cách mà một dòng chiếm, tab tính tới mốc kế tiếp. */
export function monoColumns(text: string): number {
  return [...text].reduce((column, char) => column + (char === '\t' ? TAB_SIZE - (column % TAB_SIZE) : 1), 0);
}

/**
 * Nới khung theo dòng dài nhất; hết mức thì co chữ tới sàn của phương tiện. Phần còn dư do CSS xuống dòng.
 * `fixed(size)` là bề rộng không phải chữ (lề, cột số dòng, đệm ô).
 */
export function fitMonoBlock(
  theme: ResolvedTheme,
  preferred: number,
  columns: number,
  fixed: (size: number) => number,
  width?: number,
): { readonly width: number; readonly size: number } {
  const [min, max] = FRAME_WIDTHS[theme.medium];
  const need = Math.ceil(fixed(preferred) + columns * MONO_ADVANCE * preferred);
  const frame = width ?? Math.min(max, Math.max(min, need));
  if (need <= frame) return { width: frame, size: preferred };
  const floor = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.caption;
  const fitted = Math.floor((frame - fixed(preferred)) / (columns * MONO_ADVANCE));
  return { width: frame, size: Math.max(floor, Math.min(preferred, fitted)) };
}
