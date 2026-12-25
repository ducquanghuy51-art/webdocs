import type { SlideRegistryEntry } from '../../../core/types';

/** Phần nhẹ của một mục danh mục: không kéo theo component, dữ liệu mẫu hay hàm sinh mã. */
export type SlideEntryMeta = Omit<
  SlideRegistryEntry<any>,
  'component' | 'defaultProps' | 'buildMdxSnippet' | 'buildJsxSnippet'
>;
