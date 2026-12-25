import type {VideoTheme} from '@lib/core';

/**
 * Lựa chọn theme trao cho khung xem của `@webdocs/scene-renderer`: đúng theme của video,
 * cỡ chữ và nét của phương tiện `video`.
 */
export function videoViewTheme({id}: Pick<VideoTheme, 'id'>): object {
  return {theme: id, medium: 'video'};
}
