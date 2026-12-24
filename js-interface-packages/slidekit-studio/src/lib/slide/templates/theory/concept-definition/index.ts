import { createElement } from 'react';
import {
  SlideConceptDefinitionTemplate,
  slideConceptDefinitionSampleProps,
  buildSlideConceptDefinitionMdx,
  buildSlideConceptDefinitionJsx,
  type SlideConceptDefinitionTemplateProps,
} from './SlideConceptDefinitionTemplate';

export { conceptDefinitionMeta } from './meta';
export {
  SlideConceptDefinitionTemplate,
  slideConceptDefinitionSampleProps,
  buildSlideConceptDefinitionMdx,
  buildSlideConceptDefinitionJsx,
  type SlideConceptDefinitionTemplateProps,
} from './SlideConceptDefinitionTemplate';

export type ConceptDefinitionEditorialProps = SlideConceptDefinitionTemplateProps;
export type ConceptDefinitionKineticProps = SlideConceptDefinitionTemplateProps;
export type ConceptDefinitionBlueprintProps = SlideConceptDefinitionTemplateProps;

export const conceptDefinitionEditorialSampleProps = slideConceptDefinitionSampleProps;
export const conceptDefinitionKineticSampleProps = slideConceptDefinitionSampleProps;
export const conceptDefinitionBlueprintSampleProps = slideConceptDefinitionSampleProps;

export const buildConceptDefinitionEditorialMdx = buildSlideConceptDefinitionMdx;
export const buildConceptDefinitionEditorialJsx = buildSlideConceptDefinitionJsx;
export const buildConceptDefinitionKineticMdx = buildSlideConceptDefinitionMdx;
export const buildConceptDefinitionKineticJsx = buildSlideConceptDefinitionJsx;
export const buildConceptDefinitionBlueprintMdx = buildSlideConceptDefinitionMdx;
export const buildConceptDefinitionBlueprintJsx = buildSlideConceptDefinitionJsx;

export function ConceptDefinitionEditorial(props: ConceptDefinitionEditorialProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ConceptDefinitionKinetic(props: ConceptDefinitionKineticProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ConceptDefinitionBlueprint(props: ConceptDefinitionBlueprintProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
