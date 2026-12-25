import { createElement } from 'react';
import {
  SlideChemistryReactionTemplate,
  slideChemistryReactionSampleProps,
  buildSlideChemistryReactionMdx,
  buildSlideChemistryReactionJsx,
  type SlideChemistryReactionTemplateProps,
  type ChemMechanismStep,
} from './SlideChemistryReactionTemplate';

export { chemistryReactionMeta } from './meta';
export {
  SlideChemistryReactionTemplate,
  slideChemistryReactionSampleProps,
  buildSlideChemistryReactionMdx,
  buildSlideChemistryReactionJsx,
  type SlideChemistryReactionTemplateProps,
  type ChemMechanismStep,
} from './SlideChemistryReactionTemplate';

export type ChemistryReactionEditorialProps = SlideChemistryReactionTemplateProps;
export type ChemistryReactionKineticProps = SlideChemistryReactionTemplateProps;
export type ChemistryReactionBlueprintProps = SlideChemistryReactionTemplateProps;

export const chemistryReactionEditorialSampleProps = slideChemistryReactionSampleProps;
export const chemistryReactionKineticSampleProps = slideChemistryReactionSampleProps;
export const chemistryReactionBlueprintSampleProps = slideChemistryReactionSampleProps;

export const buildChemistryReactionEditorialMdx = buildSlideChemistryReactionMdx;
export const buildChemistryReactionEditorialJsx = buildSlideChemistryReactionJsx;
export const buildChemistryReactionKineticMdx = buildSlideChemistryReactionMdx;
export const buildChemistryReactionKineticJsx = buildSlideChemistryReactionJsx;
export const buildChemistryReactionBlueprintMdx = buildSlideChemistryReactionMdx;
export const buildChemistryReactionBlueprintJsx = buildSlideChemistryReactionJsx;

export function ChemistryReactionEditorial(props: ChemistryReactionEditorialProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ChemistryReactionKinetic(props: ChemistryReactionKineticProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ChemistryReactionBlueprint(props: ChemistryReactionBlueprintProps) {
  return createElement(SlideChemistryReactionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
