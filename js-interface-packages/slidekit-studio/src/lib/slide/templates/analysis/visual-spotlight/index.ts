import { createElement } from 'react';
import { SlideVisualSpotlightTemplate, type SlideVisualSpotlightTemplateProps } from './SlideVisualSpotlightTemplate';

export { visualSpotlightMeta } from './meta';
export { visualSpotlightProfile, buildSlideVisualSpotlightMdx, buildSlideVisualSpotlightJsx } from './profile';
export { visualSpotlightSamples } from './samples';
export { SlideVisualSpotlightTemplate, type SlideVisualSpotlightTemplateProps } from './SlideVisualSpotlightTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function VisualSpotlightEditorial(props: SlideVisualSpotlightTemplateProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function VisualSpotlightKinetic(props: SlideVisualSpotlightTemplateProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function VisualSpotlightBlueprint(props: SlideVisualSpotlightTemplateProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
