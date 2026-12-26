import type { ContentEntry } from '@webdocs/domain-visuals/contracts';

/** Mục viết gọn bằng chuỗi hoặc đối tượng, đưa về một dạng để vẽ. */
export function contentParts(item: ContentEntry | { readonly title?: string; readonly detail?: string }) {
  if (typeof item === 'string') return { title: item, detail: undefined };
  return item.title ? { title: item.title, detail: item.detail } : { title: item.detail ?? '', detail: undefined };
}

export const isEmphasized = (item: unknown): boolean =>
  typeof item === 'object' && item !== null && (item as { emphasis?: boolean }).emphasis === true;
