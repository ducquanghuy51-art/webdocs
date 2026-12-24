import { createElement } from 'react';
import {
  SlideTheoremProofTemplate,
  slideTheoremProofSampleProps,
  buildSlideTheoremProofMdx,
  buildSlideTheoremProofJsx,
  type SlideTheoremProofTemplateProps,
  type TheoremProofMarginNote,
} from './SlideTheoremProofTemplate';

export { theoremProofMeta } from './meta';
export {
  SlideTheoremProofTemplate,
  slideTheoremProofSampleProps,
  buildSlideTheoremProofMdx,
  buildSlideTheoremProofJsx,
  type SlideTheoremProofTemplateProps,
  type TheoremProofMarginNote,
} from './SlideTheoremProofTemplate';

export type TheoremProofEditorialProps = SlideTheoremProofTemplateProps;
export type TheoremProofKineticProps = SlideTheoremProofTemplateProps;
export type TheoremProofBlueprintProps = SlideTheoremProofTemplateProps;

export const theoremProofEditorialSampleProps = slideTheoremProofSampleProps;
export const theoremProofKineticSampleProps = slideTheoremProofSampleProps;
export const theoremProofBlueprintSampleProps = slideTheoremProofSampleProps;

export const buildTheoremProofEditorialMdx = buildSlideTheoremProofMdx;
export const buildTheoremProofEditorialJsx = buildSlideTheoremProofJsx;
export const buildTheoremProofKineticMdx = buildSlideTheoremProofMdx;
export const buildTheoremProofKineticJsx = buildSlideTheoremProofJsx;
export const buildTheoremProofBlueprintMdx = buildSlideTheoremProofMdx;
export const buildTheoremProofBlueprintJsx = buildSlideTheoremProofJsx;

export function TheoremProofEditorial(props: TheoremProofEditorialProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TheoremProofKinetic(props: TheoremProofKineticProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TheoremProofBlueprint(props: TheoremProofBlueprintProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
