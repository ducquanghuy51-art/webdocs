import { contrastRatio } from '@webdocs/scene-renderer';
import { MIN_TEXT_CONTRAST } from '@webdocs/scene-renderer/theme';
import type { HexColor, ResolvedTheme } from '@webdocs/scene-renderer/theme';

/** Chữ cùng màu với nét khi đủ tương phản; không đủ thì dùng màu chữ chính, không pha ra màu ngoài theme. */
export function readableInk(theme: ResolvedTheme, color: string, backdrop: string = theme.colors.background): string {
  return contrastRatio(color as HexColor, backdrop as HexColor) >= MIN_TEXT_CONTRAST ? color : theme.colors.textPrimary;
}
