import { createElement } from 'react';
import { SlideLessonIntroTemplate, type SlideLessonIntroTemplateProps } from './SlideLessonIntroTemplate';

export { lessonIntroMeta } from './meta';
export { lessonIntroProfile, buildSlideLessonIntroMdx, buildSlideLessonIntroJsx } from './profile';
export { lessonIntroSamples } from './samples';
export { SlideLessonIntroTemplate, type SlideLessonIntroTemplateProps } from './SlideLessonIntroTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function LessonIntroEditorial(props: SlideLessonIntroTemplateProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function LessonIntroKinetic(props: SlideLessonIntroTemplateProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function LessonIntroBlueprint(props: SlideLessonIntroTemplateProps) {
  return createElement(SlideLessonIntroTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
