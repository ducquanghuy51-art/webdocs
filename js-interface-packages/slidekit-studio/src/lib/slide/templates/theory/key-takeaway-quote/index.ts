import { createElement } from 'react';
import { SlideKeyTakeawayQuoteTemplate, type SlideKeyTakeawayQuoteTemplateProps } from './SlideKeyTakeawayQuoteTemplate';

export { keyTakeawayQuoteMeta } from './meta';
export { keyTakeawayQuoteProfile, buildSlideKeyTakeawayQuoteMdx, buildSlideKeyTakeawayQuoteJsx } from './profile';
export { keyTakeawayQuoteSamples } from './samples';
export { SlideKeyTakeawayQuoteTemplate, type SlideKeyTakeawayQuoteTemplateProps } from './SlideKeyTakeawayQuoteTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function KeyTakeawayQuoteEditorial(props: SlideKeyTakeawayQuoteTemplateProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function KeyTakeawayQuoteKinetic(props: SlideKeyTakeawayQuoteTemplateProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function KeyTakeawayQuoteBlueprint(props: SlideKeyTakeawayQuoteTemplateProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
