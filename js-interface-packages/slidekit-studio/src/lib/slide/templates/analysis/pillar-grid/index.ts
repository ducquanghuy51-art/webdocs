import { createElement } from 'react';
import { SlidePillarGridTemplate, type SlidePillarGridTemplateProps } from './SlidePillarGridTemplate';

export { pillarGridMeta } from './meta';
export { pillarGridProfile, buildSlidePillarGridMdx, buildSlidePillarGridJsx } from './profile';
export { pillarGridSamples } from './samples';
export { SlidePillarGridTemplate, type SlidePillarGridTemplateProps } from './SlidePillarGridTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function PillarGridEditorial(props: SlidePillarGridTemplateProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PillarGridKinetic(props: SlidePillarGridTemplateProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PillarGridBlueprint(props: SlidePillarGridTemplateProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
