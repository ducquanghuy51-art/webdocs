import { createElement } from 'react';
import { SlideStepDerivationTemplate, type SlideStepDerivationTemplateProps } from './SlideStepDerivationTemplate';

export { stepDerivationMeta } from './meta';
export { stepDerivationProfile, buildSlideStepDerivationMdx, buildSlideStepDerivationJsx } from './profile';
export { stepDerivationSamples } from './samples';
export { SlideStepDerivationTemplate, type SlideStepDerivationTemplateProps } from './SlideStepDerivationTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function StepDerivationEditorial(props: SlideStepDerivationTemplateProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function StepDerivationKinetic(props: SlideStepDerivationTemplateProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function StepDerivationBlueprint(props: SlideStepDerivationTemplateProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
