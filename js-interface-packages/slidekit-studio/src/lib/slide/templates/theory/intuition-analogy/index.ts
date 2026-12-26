import { createElement } from 'react';
import { SlideIntuitionAnalogyTemplate, type SlideIntuitionAnalogyTemplateProps } from './SlideIntuitionAnalogyTemplate';

export { intuitionAnalogyMeta } from './meta';
export { intuitionAnalogyProfile, buildSlideIntuitionAnalogyMdx, buildSlideIntuitionAnalogyJsx } from './profile';
export { intuitionAnalogySamples } from './samples';
export { SlideIntuitionAnalogyTemplate, type SlideIntuitionAnalogyTemplateProps } from './SlideIntuitionAnalogyTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function IntuitionAnalogyEditorial(props: SlideIntuitionAnalogyTemplateProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function IntuitionAnalogyKinetic(props: SlideIntuitionAnalogyTemplateProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function IntuitionAnalogyBlueprint(props: SlideIntuitionAnalogyTemplateProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
