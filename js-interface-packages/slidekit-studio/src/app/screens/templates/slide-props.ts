import type { SlideRegistryEntry } from '../../../lib/core/types';

/** Chỉ chứa các slide đã được sửa; slide chưa sửa dùng `defaultProps` của chính nó. */
export type SlidePropsById = Record<string, Record<string, any>>;

export function resolveSlideProps(
  entry: SlideRegistryEntry<any>,
  propsBySlideId: SlidePropsById,
  theme: string,
): Record<string, any> {
  return { ...(propsBySlideId[entry.id] ?? entry.defaultProps), theme };
}
