import { createElement } from 'react';
import { SlideConceptDefinitionTemplate, type SlideConceptDefinitionTemplateProps } from './SlideConceptDefinitionTemplate';

export { conceptDefinitionMeta } from './meta';
export {
  conceptDefinitionProfile,
  buildSlideConceptDefinitionMdx,
  buildSlideConceptDefinitionJsx,
} from './profile';
export { conceptDefinitionSamples } from './samples';
export { SlideConceptDefinitionTemplate, type SlideConceptDefinitionTemplateProps } from './SlideConceptDefinitionTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function ConceptDefinitionEditorial(props: SlideConceptDefinitionTemplateProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ConceptDefinitionKinetic(props: SlideConceptDefinitionTemplateProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ConceptDefinitionBlueprint(props: SlideConceptDefinitionTemplateProps) {
  return createElement(SlideConceptDefinitionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
