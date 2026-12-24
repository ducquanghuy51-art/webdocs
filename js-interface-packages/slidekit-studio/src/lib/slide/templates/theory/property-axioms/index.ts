import { createElement } from 'react';
import {
  SlidePropertyAxiomsTemplate,
  slidePropertyAxiomsSampleProps,
  buildSlidePropertyAxiomsMdx,
  buildSlidePropertyAxiomsJsx,
  type SlidePropertyAxiomsTemplateProps,
  type SlidePropertyAxiomItem,
} from './SlidePropertyAxiomsTemplate';

export { propertyAxiomsMeta } from './meta';
export {
  SlidePropertyAxiomsTemplate,
  slidePropertyAxiomsSampleProps,
  buildSlidePropertyAxiomsMdx,
  buildSlidePropertyAxiomsJsx,
  type SlidePropertyAxiomsTemplateProps,
  type SlidePropertyAxiomItem,
} from './SlidePropertyAxiomsTemplate';

export type PropertyAxiomsEditorialProps = SlidePropertyAxiomsTemplateProps;
export type PropertyAxiomsKineticProps = SlidePropertyAxiomsTemplateProps;
export type PropertyAxiomsBlueprintProps = SlidePropertyAxiomsTemplateProps;

export const propertyAxiomsEditorialSampleProps = slidePropertyAxiomsSampleProps;
export const propertyAxiomsKineticSampleProps = slidePropertyAxiomsSampleProps;
export const propertyAxiomsBlueprintSampleProps = slidePropertyAxiomsSampleProps;

export const buildPropertyAxiomsEditorialMdx = buildSlidePropertyAxiomsMdx;
export const buildPropertyAxiomsEditorialJsx = buildSlidePropertyAxiomsJsx;
export const buildPropertyAxiomsKineticMdx = buildSlidePropertyAxiomsMdx;
export const buildPropertyAxiomsKineticJsx = buildSlidePropertyAxiomsJsx;
export const buildPropertyAxiomsBlueprintMdx = buildSlidePropertyAxiomsMdx;
export const buildPropertyAxiomsBlueprintJsx = buildSlidePropertyAxiomsJsx;

export function PropertyAxiomsEditorial(props: PropertyAxiomsEditorialProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PropertyAxiomsKinetic(props: PropertyAxiomsKineticProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PropertyAxiomsBlueprint(props: PropertyAxiomsBlueprintProps) {
  return createElement(SlidePropertyAxiomsTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
