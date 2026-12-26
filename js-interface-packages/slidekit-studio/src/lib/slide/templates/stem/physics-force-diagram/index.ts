import { createElement } from 'react';
import { SlidePhysicsForceDiagramTemplate, type SlidePhysicsForceDiagramTemplateProps } from './SlidePhysicsForceDiagramTemplate';

export { physicsForceDiagramMeta } from './meta';
export { physicsForceDiagramProfile, buildSlidePhysicsForceDiagramMdx, buildSlidePhysicsForceDiagramJsx } from './profile';
export { physicsForceDiagramSamples } from './samples';
export { SlidePhysicsForceDiagramTemplate, type SlidePhysicsForceDiagramTemplateProps } from './SlidePhysicsForceDiagramTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function PhysicsForceDiagramEditorial(props: SlidePhysicsForceDiagramTemplateProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PhysicsForceDiagramKinetic(props: SlidePhysicsForceDiagramTemplateProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PhysicsForceDiagramBlueprint(props: SlidePhysicsForceDiagramTemplateProps) {
  return createElement(SlidePhysicsForceDiagramTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
