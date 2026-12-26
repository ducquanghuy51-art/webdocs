import { createElement } from 'react';
import { SlidePropertyAxiomsTemplate, type SlidePropertyAxiomsTemplateProps } from './SlidePropertyAxiomsTemplate';

export { propertyAxiomsMeta } from './meta';
export { propertyAxiomsProfile, buildSlidePropertyAxiomsMdx, buildSlidePropertyAxiomsJsx } from './profile';
export { propertyAxiomsSamples } from './samples';
export { SlidePropertyAxiomsTemplate, type SlidePropertyAxiomsTemplateProps } from './SlidePropertyAxiomsTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function PropertyAxiomsEditorial(props: SlidePropertyAxiomsTemplateProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PropertyAxiomsKinetic(props: SlidePropertyAxiomsTemplateProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PropertyAxiomsBlueprint(props: SlidePropertyAxiomsTemplateProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
