import { createElement } from 'react';
import { SlideWorkedExampleTemplate, type SlideWorkedExampleTemplateProps } from './SlideWorkedExampleTemplate';

export { workedExampleMeta } from './meta';
export { workedExampleProfile, buildSlideWorkedExampleMdx, buildSlideWorkedExampleJsx } from './profile';
export { workedExampleSamples } from './samples';
export { SlideWorkedExampleTemplate, type SlideWorkedExampleTemplateProps } from './SlideWorkedExampleTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function WorkedExampleEditorial(props: SlideWorkedExampleTemplateProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function WorkedExampleKinetic(props: SlideWorkedExampleTemplateProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function WorkedExampleBlueprint(props: SlideWorkedExampleTemplateProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
