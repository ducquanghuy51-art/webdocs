import { contrastRatio } from '@webdocs/scene-renderer';
import { MIN_TEXT_CONTRAST, blendOver, withAlpha } from '@webdocs/scene-renderer/theme';
import type { HexColor, ResolvedTheme } from '@webdocs/scene-renderer/theme';

/**
 * Nhịp nét của sáu chuỗi, tính bằng bội số độ dày nét: phần thấy được, rồi khoảng hở.
 * Chuỗi đầu liền nét; các nhịp còn lại khác hẳn nhau để in đen trắng vẫn phân biệt được.
 */
const SERIES_DASHES: readonly (readonly number[])[] = [
  [],
  [4, 2.5],
  [1, 1.8],
  [7, 2, 1, 2],
  [11, 3],
  [7, 2, 1, 2, 1, 2],
];

export interface SeriesLineStyle {
  readonly stroke: HexColor;
  readonly strokeWidth: number;
  readonly strokeLinecap: 'round' | 'butt';
  readonly strokeDasharray?: string;
}

/**
 * Màu và kiểu nét của chuỗi thứ `index` (từ 0), trải thẳng vào `<path>` hoặc `<line>`.
 * Dùng cả cho mẫu nét trong chú giải. Mỗi hình có tối đa sáu chuỗi.
 *
 * `strokeDasharray` đã được dùng ở đây nên đường này không hiện dần bằng `strokeDashoffset`;
 * hãy cắt bớt điểm hoặc dùng `clipPath`.
 */
export function seriesLineStyle(
  theme: ResolvedTheme,
  index: number,
  strokeWidth: number = theme.stroke.primary,
): SeriesLineStyle {
  const stroke = theme.colors.series[index];
  if (!stroke) {
    throw new RangeError(`Hình chỉ vẽ được ${theme.colors.series.length} chuỗi; hãy gộp nhóm hoặc chia hình.`);
  }
  const { cap } = theme.stroke;
  // Đầu nét tròn dài thêm nửa độ dày ở mỗi phía, nên phải trừ vào nét và bù vào khoảng hở.
  const capLength = cap === 'round' ? 1 : 0;
  const dash = SERIES_DASHES[index]
    .map((length, i) => (i % 2 === 0 ? Math.max(0.01, length - capLength) : length + capLength) * strokeWidth)
    .map((length) => Number(length.toFixed(2)));
  return {
    stroke,
    strokeWidth,
    strokeLinecap: cap,
    ...(dash.length > 0 ? { strokeDasharray: dash.join(' ') } : {}),
  };
}

/** Màu chữ đọc rõ nhất khi đặt trên mảng tô `fill`, ví dụ số trong cột hoặc tên trong khối vật. */
export function inkOnFill(theme: ResolvedTheme, fill: HexColor): HexColor {
  const { textPrimary, textOnAccent, background } = theme.colors;
  return [textPrimary, textOnAccent, background].reduce((best, ink) =>
    contrastRatio(ink, fill) > contrastRatio(best, fill) ? ink : best,
  );
}

/**
 * Bản dùng cho chữ của một màu nét: ngả dần về màu chữ chính tới khi đủ tương phản 4,5.
 * Màu chuỗi chỉ được bảo đảm 3,0 nên nhãn nhỏ cùng màu với đường phải đi qua hàm này.
 */
export function inkFromColor(
  theme: ResolvedTheme,
  color: HexColor,
  backdrop: HexColor = theme.colors.background,
): HexColor {
  for (let mix = 0; mix < 1; mix += 0.1) {
    const ink = blendOver(withAlpha(theme.colors.textPrimary, mix), color) as HexColor;
    if (contrastRatio(ink, backdrop) >= MIN_TEXT_CONTRAST) return ink;
  }
  return theme.colors.textPrimary;
}
