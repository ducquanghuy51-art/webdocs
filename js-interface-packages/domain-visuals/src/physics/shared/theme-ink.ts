import { inkFromColor } from '../../figure-colors.js';
import type { HexColor } from '@webdocs/scene-renderer/theme';
import type { ResolvedTheme } from '../../theme.js';

/** Màu nét đủ tương phản cho chữ thì dùng luôn, không thì dùng màu chữ chính; không pha ra màu mới. */
export const themeInk = (theme: ResolvedTheme, color: HexColor): HexColor =>
  inkFromColor(theme, color) === color ? color : theme.colors.textPrimary;
