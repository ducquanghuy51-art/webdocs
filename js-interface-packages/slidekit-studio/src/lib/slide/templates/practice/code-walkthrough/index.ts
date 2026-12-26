import { createElement } from 'react';
import { SlideCodeWalkthroughTemplate, type SlideCodeWalkthroughTemplateProps } from './SlideCodeWalkthroughTemplate';

export { codeWalkthroughMeta } from './meta';
export { codeWalkthroughProfile, buildSlideCodeWalkthroughMdx, buildSlideCodeWalkthroughJsx } from './profile';
export { codeWalkthroughSamples } from './samples';
export { SlideCodeWalkthroughTemplate, type SlideCodeWalkthroughTemplateProps } from './SlideCodeWalkthroughTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function CodeWalkthroughEditorial(props: SlideCodeWalkthroughTemplateProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function CodeWalkthroughKinetic(props: SlideCodeWalkthroughTemplateProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function CodeWalkthroughBlueprint(props: SlideCodeWalkthroughTemplateProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
