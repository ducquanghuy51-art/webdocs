import { createElement } from 'react';
import {
  SlideSectionDividerTemplate,
  slideSectionDividerSampleProps,
  buildSlideSectionDividerMdx,
  buildSlideSectionDividerJsx,
  type SlideSectionDividerTemplateProps,
} from './SlideSectionDividerTemplate';

export { sectionDividerMeta } from './meta';
export {
  SlideSectionDividerTemplate,
  slideSectionDividerSampleProps,
  buildSlideSectionDividerMdx,
  buildSlideSectionDividerJsx,
  type SlideSectionDividerTemplateProps,
} from './SlideSectionDividerTemplate';

export type SectionDividerEditorialProps = SlideSectionDividerTemplateProps;
export type SectionDividerKineticProps = SlideSectionDividerTemplateProps;
export type SectionDividerBlueprintProps = SlideSectionDividerTemplateProps;

export const sectionDividerEditorialSampleProps = slideSectionDividerSampleProps;
export const sectionDividerKineticSampleProps = slideSectionDividerSampleProps;
export const sectionDividerBlueprintSampleProps = slideSectionDividerSampleProps;

export const buildSectionDividerEditorialMdx = buildSlideSectionDividerMdx;
export const buildSectionDividerEditorialJsx = buildSlideSectionDividerJsx;
export const buildSectionDividerKineticMdx = buildSlideSectionDividerMdx;
export const buildSectionDividerKineticJsx = buildSlideSectionDividerJsx;
export const buildSectionDividerBlueprintMdx = buildSlideSectionDividerMdx;
export const buildSectionDividerBlueprintJsx = buildSlideSectionDividerJsx;

export function SectionDividerEditorial(props: SectionDividerEditorialProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SectionDividerKinetic(props: SectionDividerKineticProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SectionDividerBlueprint(props: SectionDividerBlueprintProps) {
  return createElement(SlideSectionDividerTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
