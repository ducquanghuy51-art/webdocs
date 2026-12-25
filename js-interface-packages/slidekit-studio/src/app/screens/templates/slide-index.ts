import { SLIDE_PURPOSES } from '../../../lib/slide/templates/purposes';

export interface SlideIndexItem {
  readonly id: string;
  readonly purpose: string;
  readonly purposeLabel: string;
  readonly componentName: string;
}

/** Chỉ mục nhẹ của mọi slide, dựng từ metadata nên không kéo theo component. */
export const SLIDE_INDEX: readonly SlideIndexItem[] = SLIDE_PURPOSES.flatMap((meta) =>
  meta.styles.map((style) => ({
    id: style.id,
    purpose: meta.purpose,
    purposeLabel: meta.label,
    componentName: style.componentName,
  })),
);

export function getSlideIndexItem(id: string): SlideIndexItem {
  return SLIDE_INDEX.find((item) => item.id === id) ?? SLIDE_INDEX[0];
}
