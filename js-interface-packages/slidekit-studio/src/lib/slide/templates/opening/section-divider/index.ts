import { createElement } from 'react';
import { SlideSectionDividerTemplate, type SlideSectionDividerTemplateProps } from './SlideSectionDividerTemplate';

export { sectionDividerMeta } from './meta';
export { sectionDividerProfile, buildSlideSectionDividerMdx, buildSlideSectionDividerJsx } from './profile';
export { sectionDividerSamples } from './samples';
export { SlideSectionDividerTemplate, type SlideSectionDividerTemplateProps } from './SlideSectionDividerTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function SectionDividerEditorial(props: SlideSectionDividerTemplateProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SectionDividerKinetic(props: SlideSectionDividerTemplateProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SectionDividerBlueprint(props: SlideSectionDividerTemplateProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
