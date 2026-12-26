import { createElement } from 'react';
import { SlideChemistryMolecularTemplate, type SlideChemistryMolecularTemplateProps } from './SlideChemistryMolecularTemplate';

export { chemistryMolecularMeta } from './meta';
export { chemistryMolecularProfile, buildSlideChemistryMolecularMdx, buildSlideChemistryMolecularJsx } from './profile';
export { chemistryMolecularSamples } from './samples';
export { SlideChemistryMolecularTemplate, type SlideChemistryMolecularTemplateProps } from './SlideChemistryMolecularTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function ChemistryMolecularEditorial(props: SlideChemistryMolecularTemplateProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ChemistryMolecularKinetic(props: SlideChemistryMolecularTemplateProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ChemistryMolecularBlueprint(props: SlideChemistryMolecularTemplateProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
