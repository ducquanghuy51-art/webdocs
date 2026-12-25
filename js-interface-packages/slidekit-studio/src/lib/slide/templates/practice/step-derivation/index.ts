import { createElement } from 'react';
import {
  SlideStepDerivationTemplate,
  slideStepDerivationSampleProps,
  buildSlideStepDerivationMdx,
  buildSlideStepDerivationJsx,
  type SlideStepDerivationTemplateProps,
} from './SlideStepDerivationTemplate';

export { stepDerivationMeta } from './meta';
export {
  SlideStepDerivationTemplate,
  slideStepDerivationSampleProps,
  buildSlideStepDerivationMdx,
  buildSlideStepDerivationJsx,
  type SlideStepDerivationTemplateProps,
} from './SlideStepDerivationTemplate';

export type StepDerivationEditorialProps = SlideStepDerivationTemplateProps;
export type StepDerivationKineticProps = SlideStepDerivationTemplateProps;
export type StepDerivationBlueprintProps = SlideStepDerivationTemplateProps;

export const stepDerivationEditorialSampleProps = slideStepDerivationSampleProps;
export const stepDerivationKineticSampleProps = slideStepDerivationSampleProps;
export const stepDerivationBlueprintSampleProps = slideStepDerivationSampleProps;

export const buildStepDerivationEditorialMdx = buildSlideStepDerivationMdx;
export const buildStepDerivationEditorialJsx = buildSlideStepDerivationJsx;
export const buildStepDerivationKineticMdx = buildSlideStepDerivationMdx;
export const buildStepDerivationKineticJsx = buildSlideStepDerivationJsx;
export const buildStepDerivationBlueprintMdx = buildSlideStepDerivationMdx;
export const buildStepDerivationBlueprintJsx = buildSlideStepDerivationJsx;

export function StepDerivationEditorial(props: StepDerivationEditorialProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function StepDerivationKinetic(props: StepDerivationKineticProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function StepDerivationBlueprint(props: StepDerivationBlueprintProps) {
  return createElement(SlideStepDerivationTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
