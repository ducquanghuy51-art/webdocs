import { createElement } from 'react';
import { SlideSystemArchitectureTemplate, type SlideSystemArchitectureTemplateProps } from './SlideSystemArchitectureTemplate';

export { systemArchitectureMeta } from './meta';
export { systemArchitectureProfile, buildSlideSystemArchitectureMdx, buildSlideSystemArchitectureJsx } from './profile';
export { systemArchitectureSamples } from './samples';
export { SlideSystemArchitectureTemplate, type SlideSystemArchitectureTemplateProps } from './SlideSystemArchitectureTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function SystemArchitectureEditorial(props: SlideSystemArchitectureTemplateProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SystemArchitectureKinetic(props: SlideSystemArchitectureTemplateProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SystemArchitectureBlueprint(props: SlideSystemArchitectureTemplateProps) {
  return createElement(SlideSystemArchitectureTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
