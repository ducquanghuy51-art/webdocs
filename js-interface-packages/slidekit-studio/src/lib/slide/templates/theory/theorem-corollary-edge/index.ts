import { createElement } from 'react';
import {
  SlideTheoremCorollaryEdgeTemplate,
  slideTheoremCorollarySampleProps,
  buildSlideTheoremCorollaryMdx,
  buildSlideTheoremCorollaryJsx,
  type SlideTheoremCorollaryEdgeTemplateProps,
} from './SlideTheoremCorollaryEdgeTemplate';

export { theoremCorollaryMeta } from './meta';
export {
  SlideTheoremCorollaryEdgeTemplate,
  slideTheoremCorollarySampleProps,
  buildSlideTheoremCorollaryMdx,
  buildSlideTheoremCorollaryJsx,
  type SlideTheoremCorollaryEdgeTemplateProps,
} from './SlideTheoremCorollaryEdgeTemplate';

export type TheoremCorollaryEditorialProps = SlideTheoremCorollaryEdgeTemplateProps;
export type TheoremCorollaryKineticProps = SlideTheoremCorollaryEdgeTemplateProps;
export type TheoremCorollaryBlueprintProps = SlideTheoremCorollaryEdgeTemplateProps;

export const theoremCorollaryEditorialSampleProps = slideTheoremCorollarySampleProps;
export const theoremCorollaryKineticSampleProps = slideTheoremCorollarySampleProps;
export const theoremCorollaryBlueprintSampleProps = slideTheoremCorollarySampleProps;

export const buildTheoremCorollaryEditorialMdx = buildSlideTheoremCorollaryMdx;
export const buildTheoremCorollaryEditorialJsx = buildSlideTheoremCorollaryJsx;
export const buildTheoremCorollaryKineticMdx = buildSlideTheoremCorollaryMdx;
export const buildTheoremCorollaryKineticJsx = buildSlideTheoremCorollaryJsx;
export const buildTheoremCorollaryBlueprintMdx = buildSlideTheoremCorollaryMdx;
export const buildTheoremCorollaryBlueprintJsx = buildSlideTheoremCorollaryJsx;

export function TheoremCorollaryEditorial(props: TheoremCorollaryEditorialProps) {
  return createElement(SlideTheoremCorollaryEdgeTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TheoremCorollaryKinetic(props: TheoremCorollaryKineticProps) {
  return createElement(SlideTheoremCorollaryEdgeTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TheoremCorollaryBlueprint(props: TheoremCorollaryBlueprintProps) {
  return createElement(SlideTheoremCorollaryEdgeTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
