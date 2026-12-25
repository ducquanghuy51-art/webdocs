import { createElement } from 'react';
import {
  SlideProcessFrameworkTemplate,
  slideProcessFrameworkSampleProps,
  buildSlideProcessFrameworkMdx,
  buildSlideProcessFrameworkJsx,
  type SlideProcessFrameworkTemplateProps,
} from './SlideProcessFrameworkTemplate';

export { processFrameworkMeta } from './meta';
export {
  SlideProcessFrameworkTemplate,
  slideProcessFrameworkSampleProps,
  buildSlideProcessFrameworkMdx,
  buildSlideProcessFrameworkJsx,
  type SlideProcessFrameworkTemplateProps,
} from './SlideProcessFrameworkTemplate';

export type ProcessFrameworkEditorialProps = SlideProcessFrameworkTemplateProps;
export type ProcessFrameworkKineticProps = SlideProcessFrameworkTemplateProps;
export type ProcessFrameworkBlueprintProps = SlideProcessFrameworkTemplateProps;

export const processFrameworkEditorialSampleProps = slideProcessFrameworkSampleProps;
export const processFrameworkKineticSampleProps = slideProcessFrameworkSampleProps;
export const processFrameworkBlueprintSampleProps = slideProcessFrameworkSampleProps;

export const buildProcessFrameworkEditorialMdx = buildSlideProcessFrameworkMdx;
export const buildProcessFrameworkEditorialJsx = buildSlideProcessFrameworkJsx;
export const buildProcessFrameworkKineticMdx = buildSlideProcessFrameworkMdx;
export const buildProcessFrameworkKineticJsx = buildSlideProcessFrameworkJsx;
export const buildProcessFrameworkBlueprintMdx = buildSlideProcessFrameworkMdx;
export const buildProcessFrameworkBlueprintJsx = buildSlideProcessFrameworkJsx;

export function ProcessFrameworkEditorial(props: ProcessFrameworkEditorialProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ProcessFrameworkKinetic(props: ProcessFrameworkKineticProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ProcessFrameworkBlueprint(props: ProcessFrameworkBlueprintProps) {
  return createElement(SlideProcessFrameworkTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
