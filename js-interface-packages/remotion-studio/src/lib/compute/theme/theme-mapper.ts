import type {VideoTheme} from '@lib/core';
import type {CanonicalThemeId} from '@webdocs/scene-renderer/theme';

/**
 * Lựa chọn theme trao cho khung xem của `@webdocs/scene-renderer`: đúng theme của video,
 * cỡ chữ và nét của phương tiện `video`.
 */
export function videoViewTheme({id}: Pick<VideoTheme, 'id'>): {theme: CanonicalThemeId; medium: 'video'} {
  return {theme: id, medium: 'video'};
}
