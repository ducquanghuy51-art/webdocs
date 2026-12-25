import type { HexColor } from '@webdocs/scene-renderer/theme';
import { inkFromColor } from '../../figure-colors.js';
import type { ResolvedTheme } from '../../theme.js';

/** Màu chữ của nhãn cùng màu với nét: giữ màu nét khi đủ tương phản, nếu không thì dùng màu chữ chính của theme. */
export const labelInk = (theme: ResolvedTheme, color: HexColor): HexColor =>
  inkFromColor(theme, color) === color ? color : theme.colors.textPrimary;
