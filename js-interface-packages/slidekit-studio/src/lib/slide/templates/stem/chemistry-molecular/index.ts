import { createElement } from 'react';
import {
  SlideChemistryMolecularTemplate,
  slideChemistryMolecularSampleProps,
  buildSlideChemistryMolecularMdx,
  buildSlideChemistryMolecularJsx,
  type SlideChemistryMolecularTemplateProps,
} from './SlideChemistryMolecularTemplate';

export { chemistryMolecularMeta } from './meta';
export {
  SlideChemistryMolecularTemplate,
  slideChemistryMolecularSampleProps,
  buildSlideChemistryMolecularMdx,
  buildSlideChemistryMolecularJsx,
  type SlideChemistryMolecularTemplateProps,
} from './SlideChemistryMolecularTemplate';

export type ChemistryMolecularEditorialProps = SlideChemistryMolecularTemplateProps;
export type ChemistryMolecularKineticProps = SlideChemistryMolecularTemplateProps;
export type ChemistryMolecularBlueprintProps = SlideChemistryMolecularTemplateProps;

export const chemistryMolecularEditorialSampleProps = slideChemistryMolecularSampleProps;
export const chemistryMolecularKineticSampleProps = slideChemistryMolecularSampleProps;
export const chemistryMolecularBlueprintSampleProps = slideChemistryMolecularSampleProps;

export const buildChemistryMolecularEditorialMdx = buildSlideChemistryMolecularMdx;
export const buildChemistryMolecularEditorialJsx = buildSlideChemistryMolecularJsx;
export const buildChemistryMolecularKineticMdx = buildSlideChemistryMolecularMdx;
export const buildChemistryMolecularKineticJsx = buildSlideChemistryMolecularJsx;
export const buildChemistryMolecularBlueprintMdx = buildSlideChemistryMolecularMdx;
export const buildChemistryMolecularBlueprintJsx = buildSlideChemistryMolecularJsx;

export function ChemistryMolecularEditorial(props: ChemistryMolecularEditorialProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ChemistryMolecularKinetic(props: ChemistryMolecularKineticProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ChemistryMolecularBlueprint(props: ChemistryMolecularBlueprintProps) {
  return createElement(SlideChemistryMolecularTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
