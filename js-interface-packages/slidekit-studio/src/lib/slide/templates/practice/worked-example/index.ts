import { createElement } from 'react';
import {
  SlideWorkedExampleTemplate,
  slideWorkedExampleSampleProps,
  buildSlideWorkedExampleMdx,
  buildSlideWorkedExampleJsx,
  type SlideWorkedExampleTemplateProps,
} from './SlideWorkedExampleTemplate';

export { workedExampleMeta } from './meta';
export {
  SlideWorkedExampleTemplate,
  slideWorkedExampleSampleProps,
  buildSlideWorkedExampleMdx,
  buildSlideWorkedExampleJsx,
  type SlideWorkedExampleTemplateProps,
} from './SlideWorkedExampleTemplate';

export type WorkedExampleEditorialProps = SlideWorkedExampleTemplateProps;
export type WorkedExampleKineticProps = SlideWorkedExampleTemplateProps;
export type WorkedExampleBlueprintProps = SlideWorkedExampleTemplateProps;

export const workedExampleEditorialSampleProps = slideWorkedExampleSampleProps;
export const workedExampleKineticSampleProps = slideWorkedExampleSampleProps;
export const workedExampleBlueprintSampleProps = slideWorkedExampleSampleProps;

export const buildWorkedExampleEditorialMdx = buildSlideWorkedExampleMdx;
export const buildWorkedExampleEditorialJsx = buildSlideWorkedExampleJsx;
export const buildWorkedExampleKineticMdx = buildSlideWorkedExampleMdx;
export const buildWorkedExampleKineticJsx = buildSlideWorkedExampleJsx;
export const buildWorkedExampleBlueprintMdx = buildSlideWorkedExampleMdx;
export const buildWorkedExampleBlueprintJsx = buildSlideWorkedExampleJsx;

export function WorkedExampleEditorial(props: WorkedExampleEditorialProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function WorkedExampleKinetic(props: WorkedExampleKineticProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function WorkedExampleBlueprint(props: WorkedExampleBlueprintProps) {
  return createElement(SlideWorkedExampleTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
