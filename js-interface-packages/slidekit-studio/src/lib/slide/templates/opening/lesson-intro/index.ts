import { createElement } from 'react';
import {
  SlideLessonIntroTemplate,
  slideLessonIntroSampleProps,
  buildSlideLessonIntroMdx,
  buildSlideLessonIntroJsx,
  type SlideLessonIntroTemplateProps,
} from './SlideLessonIntroTemplate';

export { lessonIntroMeta } from './meta';
export {
  SlideLessonIntroTemplate,
  slideLessonIntroSampleProps,
  buildSlideLessonIntroMdx,
  buildSlideLessonIntroJsx,
  type SlideLessonIntroTemplateProps,
} from './SlideLessonIntroTemplate';

export type LessonIntroEditorialProps = SlideLessonIntroTemplateProps;
export type LessonIntroKineticProps = SlideLessonIntroTemplateProps;
export type LessonIntroBlueprintProps = SlideLessonIntroTemplateProps;

export const lessonIntroEditorialSampleProps = slideLessonIntroSampleProps;
export const lessonIntroKineticSampleProps = slideLessonIntroSampleProps;
export const lessonIntroBlueprintSampleProps = slideLessonIntroSampleProps;

export const buildLessonIntroEditorialMdx = buildSlideLessonIntroMdx;
export const buildLessonIntroEditorialJsx = buildSlideLessonIntroJsx;
export const lessonIntroEditorialMdxSnippet = buildSlideLessonIntroMdx(slideLessonIntroSampleProps);

export const buildLessonIntroKineticMdx = buildSlideLessonIntroMdx;
export const buildLessonIntroKineticJsx = buildSlideLessonIntroJsx;
export const lessonIntroKineticMdxSnippet = buildSlideLessonIntroMdx(slideLessonIntroSampleProps);

export const buildLessonIntroBlueprintMdx = buildSlideLessonIntroMdx;
export const buildLessonIntroBlueprintJsx = buildSlideLessonIntroJsx;

export function LessonIntroEditorial(props: LessonIntroEditorialProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function LessonIntroKinetic(props: LessonIntroKineticProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function LessonIntroBlueprint(props: LessonIntroBlueprintProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
