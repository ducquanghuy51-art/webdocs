import { createElement } from 'react';
import { SlideTheoremCorollaryTemplate, type SlideTheoremCorollaryTemplateProps } from './SlideTheoremCorollaryTemplate';

export { theoremCorollaryMeta } from './meta';
export { theoremCorollaryProfile, buildSlideTheoremCorollaryMdx, buildSlideTheoremCorollaryJsx } from './profile';
export { theoremCorollarySamples } from './samples';
export { SlideTheoremCorollaryTemplate, type SlideTheoremCorollaryTemplateProps } from './SlideTheoremCorollaryTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function TheoremCorollaryEditorial(props: SlideTheoremCorollaryTemplateProps) {
  return createElement(SlideTheoremCorollaryTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TheoremCorollaryKinetic(props: SlideTheoremCorollaryTemplateProps) {
  return createElement(SlideTheoremCorollaryTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TheoremCorollaryBlueprint(props: SlideTheoremCorollaryTemplateProps) {
  return createElement(SlideTheoremCorollaryTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
