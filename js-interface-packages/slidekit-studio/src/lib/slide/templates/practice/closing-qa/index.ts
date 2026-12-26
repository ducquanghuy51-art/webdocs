import { createElement } from 'react';
import { SlideClosingQaTemplate, type SlideClosingQaTemplateProps } from './SlideClosingQaTemplate';

export { closingQaMeta } from './meta';
export { closingQaProfile, buildSlideClosingQaMdx, buildSlideClosingQaJsx } from './profile';
export { closingQaSamples } from './samples';
export { SlideClosingQaTemplate, type SlideClosingQaTemplateProps } from './SlideClosingQaTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function ClosingQaEditorial(props: SlideClosingQaTemplateProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ClosingQaKinetic(props: SlideClosingQaTemplateProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ClosingQaBlueprint(props: SlideClosingQaTemplateProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
