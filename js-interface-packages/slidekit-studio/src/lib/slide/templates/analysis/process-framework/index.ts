import { createElement } from 'react';
import { SlideProcessFrameworkTemplate, type SlideProcessFrameworkTemplateProps } from './SlideProcessFrameworkTemplate';

export { processFrameworkMeta } from './meta';
export { processFrameworkProfile, buildSlideProcessFrameworkMdx, buildSlideProcessFrameworkJsx } from './profile';
export { processFrameworkSamples } from './samples';
export { SlideProcessFrameworkTemplate, type SlideProcessFrameworkTemplateProps } from './SlideProcessFrameworkTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function ProcessFrameworkEditorial(props: SlideProcessFrameworkTemplateProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ProcessFrameworkKinetic(props: SlideProcessFrameworkTemplateProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ProcessFrameworkBlueprint(props: SlideProcessFrameworkTemplateProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
