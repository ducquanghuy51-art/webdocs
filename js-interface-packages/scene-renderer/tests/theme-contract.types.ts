/** Phép kiểm kiểu, được biên dịch trong theme-contract.test.ts; không chạy. */
import type { MediumTuning, ThemeColors, ThemeSource, ThemeSources, Tone } from '../src/theme/index.js';

declare const colors: ThemeColors;
declare const source: ThemeSource;
declare const editorial: ThemeSource & { readonly id: 'editorial' };

// @ts-expect-error Sắc thái ngoài năm giá trị chuẩn.
export const oldTone: Tone = 'theorem';

// @ts-expect-error Bản giấy phải có nền sáng.
export const darkPaper: ThemeSource['editions'] = { screen: { mode: 'dark', colors }, paper: { mode: 'dark', colors } };

// @ts-expect-error Thiếu ba theme còn lại.
export const oneTheme: ThemeSources = { editorial };

// @ts-expect-error Khóa và id của theme phải trùng nhau.
export const wrongId: ThemeSources['modern'] = editorial;

// @ts-expect-error Chữ phải là màu đặc.
export const softText: ThemeColors = { ...colors, textPrimary: 'rgba(0, 0, 0, 0.8)' };

export const noReason: MediumTuning<'slide'> = {
  medium: 'slide',
  // @ts-expect-error Thiếu lý do.
  all: { density: { value: 1 } },
};

export const recolor: MediumTuning<'video'> = {
  medium: 'video',
  // @ts-expect-error Studio không được đổi màu.
  all: { colors: { value: source.editions.screen.colors, reasonVi: 'x' } },
};

export const slideReading: MediumTuning<'slide'> = {
  medium: 'slide',
  // @ts-expect-error Kiểu đọc chỉ có ở sách.
  all: { readingModes: { value: ['paper'], reasonVi: 'x' } },
};
