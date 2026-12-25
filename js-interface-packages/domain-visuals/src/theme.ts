import { DEFAULT_THEME_ID, resolveTheme } from '@webdocs/scene-renderer/theme';
import type {
  CanonicalThemeId,
  InterfaceMedium,
  ReadingMode,
  ResolvedTheme,
} from '@webdocs/scene-renderer/theme';

export { CANONICAL_THEME_IDS } from '@webdocs/scene-renderer/theme';
export type { CanonicalThemeId, InterfaceMedium, ReadingMode, ResolvedTheme };

export {
  clampProgress,
  resolveMediumProgress,
  resolveProgressStage,
  resolveStaggeredProgress,
  type VisualProgressInput,
  type VisualProgressStage,
} from './progress.js';

export type VisualThemeInput = CanonicalThemeId;

export type DomainLatexMode = 'none' | 'dom-overlay' | 'svg-foreign-object';

/** Ba lựa chọn quyết định diện mạo của một hình. Bỏ trống thì lấy Editorial, bản màn hình, cỡ slide. */
export interface VisualThemeSelection {
  readonly theme?: VisualThemeInput;
  /** `screen` hoặc `paper`; `sepia` và `night` chỉ dùng được ở sách. */
  readonly edition?: ReadingMode;
  readonly medium?: InterfaceMedium;
}

/** Thuộc tính khung chung của 48 hình; dữ liệu riêng của hình không nằm ở đây. */
export interface DomainVisualBaseProps extends VisualThemeSelection {
  /** Tiến trình hiển thị 0..1 (mặc định 1 cho Slide/Sách; nhận 0..1 từ frame ở Remotion). */
  readonly progress?: number;
  readonly width?: number;
  readonly height?: number;
  readonly title?: string;
  readonly className?: string;
  /** Tiền tố cho ID trong `<defs>`, để nhiều hình trên một trang không trùng ID. */
  readonly idPrefix?: string;
  /** Cách vẽ công thức trong nhãn; mặc định `none`. */
  readonly latexMode?: DomainLatexMode;
}

/** Màu, phông, cỡ chữ và nét của hình, lấy từ nguồn theme duy nhất. */
export function resolveVisualTheme({
  theme = DEFAULT_THEME_ID,
  edition = 'screen',
  medium = 'slide',
}: VisualThemeSelection): ResolvedTheme {
  return resolveTheme(theme, edition, medium);
}

/** Đưa chữ tiếng Việt và ký hiệu khoa học về dạng Unicode NFC. */
export function normalizeVisualText(text: string): string {
  return text.normalize('NFC');
}
