import { createElement } from 'react';
import {
  SlideClosingQaTemplate,
  slideClosingQaSampleProps,
  buildSlideClosingQaMdx,
  buildSlideClosingQaJsx,
  type SlideClosingQaTemplateProps,
} from './SlideClosingQaTemplate';

export { closingQaMeta } from './meta';
export {
  SlideClosingQaTemplate,
  slideClosingQaSampleProps,
  buildSlideClosingQaMdx,
  buildSlideClosingQaJsx,
  type SlideClosingQaTemplateProps,
} from './SlideClosingQaTemplate';

export type ClosingQaEditorialProps = SlideClosingQaTemplateProps;
export type ClosingQaKineticProps = SlideClosingQaTemplateProps;
export type ClosingQaBlueprintProps = SlideClosingQaTemplateProps;

export const closingQaEditorialSampleProps = slideClosingQaSampleProps;
export const closingQaKineticSampleProps = slideClosingQaSampleProps;
export const closingQaBlueprintSampleProps = slideClosingQaSampleProps;

export const buildClosingQaEditorialMdx = buildSlideClosingQaMdx;
export const buildClosingQaEditorialJsx = buildSlideClosingQaJsx;
export const buildClosingQaKineticMdx = buildSlideClosingQaMdx;
export const buildClosingQaKineticJsx = buildSlideClosingQaJsx;
export const buildClosingQaBlueprintMdx = buildSlideClosingQaMdx;
export const buildClosingQaBlueprintJsx = buildSlideClosingQaJsx;

export function ClosingQaEditorial(props: ClosingQaEditorialProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function ClosingQaKinetic(props: ClosingQaKineticProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function ClosingQaBlueprint(props: ClosingQaBlueprintProps) {
  return createElement(SlideClosingQaTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
