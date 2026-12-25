import { createElement } from 'react';
import {
  SlideSplitComparisonTemplate,
  slideSplitComparisonSampleProps,
  buildSlideSplitComparisonMdx,
  buildSlideSplitComparisonJsx,
  type SlideSplitComparisonTemplateProps,
} from './SlideSplitComparisonTemplate';

export { splitComparisonMeta } from './meta';
export {
  SlideSplitComparisonTemplate,
  slideSplitComparisonSampleProps,
  buildSlideSplitComparisonMdx,
  buildSlideSplitComparisonJsx,
  type SlideSplitComparisonTemplateProps,
} from './SlideSplitComparisonTemplate';

export type SplitComparisonEditorialProps = SlideSplitComparisonTemplateProps;
export type SplitComparisonKineticProps = SlideSplitComparisonTemplateProps;
export type SplitComparisonBlueprintProps = SlideSplitComparisonTemplateProps;

export const splitComparisonEditorialSampleProps = slideSplitComparisonSampleProps;
export const splitComparisonKineticSampleProps = slideSplitComparisonSampleProps;
export const splitComparisonBlueprintSampleProps = slideSplitComparisonSampleProps;

export const buildSplitComparisonEditorialMdx = buildSlideSplitComparisonMdx;
export const buildSplitComparisonEditorialJsx = buildSlideSplitComparisonJsx;
export const buildSplitComparisonKineticMdx = buildSlideSplitComparisonMdx;
export const buildSplitComparisonKineticJsx = buildSlideSplitComparisonJsx;
export const buildSplitComparisonBlueprintMdx = buildSlideSplitComparisonMdx;
export const buildSplitComparisonBlueprintJsx = buildSlideSplitComparisonJsx;

export function SplitComparisonEditorial(props: SplitComparisonEditorialProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SplitComparisonKinetic(props: SplitComparisonKineticProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SplitComparisonBlueprint(props: SplitComparisonBlueprintProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
