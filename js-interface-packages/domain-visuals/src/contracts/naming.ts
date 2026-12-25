import type { InterfaceMedium } from '@webdocs/scene-renderer/theme';

export type { InterfaceMedium };

export const MEDIUMS = ['video', 'slide', 'book'] as const satisfies readonly InterfaceMedium[];

/** Tiền tố component của từng studio: tiền tố + tên gốc (guide-008, mục 8.2). */
export const MEDIUM_PREFIX = {
  video: 'Video',
  slide: 'Slide',
  book: 'Book',
} as const satisfies Readonly<Record<InterfaceMedium, string>>;
export type MediumPrefix = (typeof MEDIUM_PREFIX)[InterfaceMedium];

/** `VariationTableView` → `VideoVariationTable`, `SlideVariationTable`, `BookVariationTable`. */
export function domainVisualComponentName(medium: InterfaceMedium, id: string): string {
  return `${MEDIUM_PREFIX[medium]}${id.replace(/View$/, '')}`;
}
