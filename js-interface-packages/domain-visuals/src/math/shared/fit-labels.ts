import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import type { ResolvedTheme } from '../../theme.js';

export interface FrameSize {
  readonly width: number;
  readonly height: number;
}

/**
 * Tìm cách đặt nhãn không chạm nhau: thử cỡ chữ lớn trước, hết chỗ thì giảm tới cỡ nhỏ nhất
 * của phương tiện, rồi mới nới rộng hình.
 */
export function fitLabels<T extends { readonly clear: boolean }>(
  { textSizes, medium }: ResolvedTheme,
  { width, height }: FrameSize,
  layoutAt: (size: FrameSize, labelSize: number) => T,
): T {
  const sizes = [...new Set([textSizes.label, textSizes.figureLabel, MEDIUM_TUNING_LIMITS[medium].minTextPx.figureLabel])];
  const first = layoutAt({ width, height }, sizes[0]);
  if (first.clear) return first;
  for (const zoom of [1, 1.2, 1.45, 1.75, 2.1]) {
    for (const size of sizes) {
      const layout = layoutAt({ width: width * zoom, height: height * zoom }, size);
      if (layout.clear) return layout;
    }
  }
  return layoutAt({ width: width * 2.1, height: height * 2.1 }, sizes[sizes.length - 1]);
}
