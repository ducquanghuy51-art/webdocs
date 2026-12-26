import { createElement } from 'react';
import { SlideNarrativeHookTemplate, type SlideNarrativeHookTemplateProps } from './SlideNarrativeHookTemplate';

export { narrativeHookMeta } from './meta';
export { narrativeHookProfile, buildSlideNarrativeHookMdx, buildSlideNarrativeHookJsx } from './profile';
export { narrativeHookSamples } from './samples';
export { SlideNarrativeHookTemplate, type SlideNarrativeHookTemplateProps } from './SlideNarrativeHookTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function NarrativeHookEditorial(props: SlideNarrativeHookTemplateProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function NarrativeHookKinetic(props: SlideNarrativeHookTemplateProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function NarrativeHookBlueprint(props: SlideNarrativeHookTemplateProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
