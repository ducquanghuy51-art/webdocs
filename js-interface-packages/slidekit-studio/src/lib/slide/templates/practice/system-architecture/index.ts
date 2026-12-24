import { createElement } from 'react';
import {
  SlideSystemArchitectureTemplate,
  slideSystemArchitectureSampleProps,
  buildSlideSystemArchitectureMdx,
  buildSlideSystemArchitectureJsx,
  type SlideSystemArchitectureTemplateProps,
} from './SlideSystemArchitectureTemplate';

export { systemArchitectureMeta } from './meta';
export {
  SlideSystemArchitectureTemplate,
  slideSystemArchitectureSampleProps,
  buildSlideSystemArchitectureMdx,
  buildSlideSystemArchitectureJsx,
  type SlideSystemArchitectureTemplateProps,
} from './SlideSystemArchitectureTemplate';

export type SystemArchitectureEditorialProps = SlideSystemArchitectureTemplateProps;
export type SystemArchitectureKineticProps = SlideSystemArchitectureTemplateProps;
export type SystemArchitectureBlueprintProps = SlideSystemArchitectureTemplateProps;

export const systemArchitectureEditorialSampleProps = slideSystemArchitectureSampleProps;
export const systemArchitectureKineticSampleProps = slideSystemArchitectureSampleProps;
export const systemArchitectureBlueprintSampleProps = slideSystemArchitectureSampleProps;

export const buildSystemArchitectureEditorialMdx = buildSlideSystemArchitectureMdx;
export const buildSystemArchitectureEditorialJsx = buildSlideSystemArchitectureJsx;
export const buildSystemArchitectureKineticMdx = buildSlideSystemArchitectureMdx;
export const buildSystemArchitectureKineticJsx = buildSlideSystemArchitectureJsx;
export const buildSystemArchitectureBlueprintMdx = buildSlideSystemArchitectureMdx;
export const buildSystemArchitectureBlueprintJsx = buildSlideSystemArchitectureJsx;

export function SystemArchitectureEditorial(props: SystemArchitectureEditorialProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SystemArchitectureKinetic(props: SystemArchitectureKineticProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SystemArchitectureBlueprint(props: SystemArchitectureBlueprintProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
