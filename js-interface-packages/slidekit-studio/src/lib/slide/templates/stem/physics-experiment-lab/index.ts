import { createElement } from 'react';
import { SlidePhysicsExperimentLabTemplate, type SlidePhysicsExperimentLabTemplateProps } from './SlidePhysicsExperimentLabTemplate';

export { physicsExperimentLabMeta } from './meta';
export { physicsExperimentLabProfile, buildSlidePhysicsExperimentLabMdx, buildSlidePhysicsExperimentLabJsx } from './profile';
export { physicsExperimentLabSamples } from './samples';
export { SlidePhysicsExperimentLabTemplate, type SlidePhysicsExperimentLabTemplateProps } from './SlidePhysicsExperimentLabTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function PhysicsExperimentLabEditorial(props: SlidePhysicsExperimentLabTemplateProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PhysicsExperimentLabKinetic(props: SlidePhysicsExperimentLabTemplateProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PhysicsExperimentLabBlueprint(props: SlidePhysicsExperimentLabTemplateProps) {
  return createElement(SlidePhysicsExperimentLabTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
