import { createElement } from 'react';
import {
  SlidePhysicsExperimentLabTemplate,
  slidePhysicsExperimentLabSampleProps,
  buildSlidePhysicsExperimentLabMdx,
  buildSlidePhysicsExperimentLabJsx,
  type SlidePhysicsExperimentLabTemplateProps,
} from './SlidePhysicsExperimentLabTemplate';

export { physicsExperimentLabMeta } from './meta';
export {
  SlidePhysicsExperimentLabTemplate,
  slidePhysicsExperimentLabSampleProps,
  buildSlidePhysicsExperimentLabMdx,
  buildSlidePhysicsExperimentLabJsx,
  type SlidePhysicsExperimentLabTemplateProps,
} from './SlidePhysicsExperimentLabTemplate';

export type PhysicsExperimentLabEditorialProps = SlidePhysicsExperimentLabTemplateProps;
export type PhysicsExperimentLabKineticProps = SlidePhysicsExperimentLabTemplateProps;
export type PhysicsExperimentLabBlueprintProps = SlidePhysicsExperimentLabTemplateProps;

export const physicsExperimentLabEditorialSampleProps = slidePhysicsExperimentLabSampleProps;
export const physicsExperimentLabKineticSampleProps = slidePhysicsExperimentLabSampleProps;
export const physicsExperimentLabBlueprintSampleProps = slidePhysicsExperimentLabSampleProps;

export const buildPhysicsExperimentLabEditorialMdx = buildSlidePhysicsExperimentLabMdx;
export const buildPhysicsExperimentLabEditorialJsx = buildSlidePhysicsExperimentLabJsx;
export const buildPhysicsExperimentLabKineticMdx = buildSlidePhysicsExperimentLabMdx;
export const buildPhysicsExperimentLabKineticJsx = buildSlidePhysicsExperimentLabJsx;
export const buildPhysicsExperimentLabBlueprintMdx = buildSlidePhysicsExperimentLabMdx;
export const buildPhysicsExperimentLabBlueprintJsx = buildSlidePhysicsExperimentLabJsx;

export function PhysicsExperimentLabEditorial(props: PhysicsExperimentLabEditorialProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PhysicsExperimentLabKinetic(props: PhysicsExperimentLabKineticProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PhysicsExperimentLabBlueprint(props: PhysicsExperimentLabBlueprintProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
