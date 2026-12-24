import { createElement } from 'react';
import {
  SlidePhysicsForceDiagramTemplate,
  slidePhysicsForceDiagramSampleProps,
  buildSlidePhysicsForceDiagramMdx,
  buildSlidePhysicsForceDiagramJsx,
  type SlidePhysicsForceDiagramTemplateProps,
} from './SlidePhysicsForceDiagramTemplate';

export { physicsForceDiagramMeta } from './meta';
export {
  SlidePhysicsForceDiagramTemplate,
  slidePhysicsForceDiagramSampleProps,
  buildSlidePhysicsForceDiagramMdx,
  buildSlidePhysicsForceDiagramJsx,
  type SlidePhysicsForceDiagramTemplateProps,
} from './SlidePhysicsForceDiagramTemplate';

export type PhysicsForceDiagramEditorialProps = SlidePhysicsForceDiagramTemplateProps;
export type PhysicsForceDiagramKineticProps = SlidePhysicsForceDiagramTemplateProps;
export type PhysicsForceDiagramBlueprintProps = SlidePhysicsForceDiagramTemplateProps;

export const physicsForceDiagramEditorialSampleProps = slidePhysicsForceDiagramSampleProps;
export const physicsForceDiagramKineticSampleProps = slidePhysicsForceDiagramSampleProps;
export const physicsForceDiagramBlueprintSampleProps = slidePhysicsForceDiagramSampleProps;

export const buildPhysicsForceDiagramEditorialMdx = buildSlidePhysicsForceDiagramMdx;
export const buildPhysicsForceDiagramEditorialJsx = buildSlidePhysicsForceDiagramJsx;
export const buildPhysicsForceDiagramKineticMdx = buildSlidePhysicsForceDiagramMdx;
export const buildPhysicsForceDiagramKineticJsx = buildSlidePhysicsForceDiagramJsx;
export const buildPhysicsForceDiagramBlueprintMdx = buildSlidePhysicsForceDiagramMdx;
export const buildPhysicsForceDiagramBlueprintJsx = buildSlidePhysicsForceDiagramJsx;

export function PhysicsForceDiagramEditorial(props: PhysicsForceDiagramEditorialProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PhysicsForceDiagramKinetic(props: PhysicsForceDiagramKineticProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PhysicsForceDiagramBlueprint(props: PhysicsForceDiagramBlueprintProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
