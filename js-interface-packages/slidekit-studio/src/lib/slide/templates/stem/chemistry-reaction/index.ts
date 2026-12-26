import { createElement } from 'react';
import { SlideChemistryReactionTemplate, type SlideChemistryReactionTemplateProps } from './SlideChemistryReactionTemplate';

export { chemistryReactionMeta } from './meta';
export { chemistryReactionProfile, buildSlideChemistryReactionMdx, buildSlideChemistryReactionJsx } from './profile';
export { chemistryReactionSamples } from './samples';
export { SlideChemistryReactionTemplate, type SlideChemistryReactionTemplateProps } from './SlideChemistryReactionTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function ChemistryReactionEditorial(props: SlideChemistryReactionTemplateProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ChemistryReactionKinetic(props: SlideChemistryReactionTemplateProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ChemistryReactionBlueprint(props: SlideChemistryReactionTemplateProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
