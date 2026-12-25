import { createElement } from 'react';
import {
  SlideSummaryChecklistTemplate,
  slideSummaryChecklistSampleProps,
  buildSlideSummaryChecklistMdx,
  buildSlideSummaryChecklistJsx,
  type SlideSummaryChecklistTemplateProps,
} from './SlideSummaryChecklistTemplate';

export { summaryChecklistMeta } from './meta';
export {
  SlideSummaryChecklistTemplate,
  slideSummaryChecklistSampleProps,
  buildSlideSummaryChecklistMdx,
  buildSlideSummaryChecklistJsx,
  type SlideSummaryChecklistTemplateProps,
} from './SlideSummaryChecklistTemplate';

export type SummaryChecklistEditorialProps = SlideSummaryChecklistTemplateProps;
export type SummaryChecklistKineticProps = SlideSummaryChecklistTemplateProps;
export type SummaryChecklistBlueprintProps = SlideSummaryChecklistTemplateProps;

export const summaryChecklistEditorialSampleProps = slideSummaryChecklistSampleProps;
export const summaryChecklistKineticSampleProps = slideSummaryChecklistSampleProps;
export const summaryChecklistBlueprintSampleProps = slideSummaryChecklistSampleProps;

export const buildSummaryChecklistEditorialMdx = buildSlideSummaryChecklistMdx;
export const buildSummaryChecklistEditorialJsx = buildSlideSummaryChecklistJsx;
export const buildSummaryChecklistKineticMdx = buildSlideSummaryChecklistMdx;
export const buildSummaryChecklistKineticJsx = buildSlideSummaryChecklistJsx;
export const buildSummaryChecklistBlueprintMdx = buildSlideSummaryChecklistMdx;
export const buildSummaryChecklistBlueprintJsx = buildSlideSummaryChecklistJsx;

export function SummaryChecklistEditorial(props: SummaryChecklistEditorialProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SummaryChecklistKinetic(props: SummaryChecklistKineticProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SummaryChecklistBlueprint(props: SummaryChecklistBlueprintProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
