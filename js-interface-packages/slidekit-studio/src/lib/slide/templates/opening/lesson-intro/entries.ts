import type { SlideRegistryEntry } from '../../../../core/types';
import { LessonIntroBlueprint, LessonIntroEditorial, LessonIntroKinetic } from './index';
import { lessonIntroEntryMetas } from './meta';
import { buildSlideLessonIntroJsx, buildSlideLessonIntroMdx } from './profile';
import { lessonIntroSamples } from './samples';

export const lessonIntroEntries: SlideRegistryEntry<any>[] = [LessonIntroEditorial, LessonIntroKinetic, LessonIntroBlueprint].map(
  (component, index) => ({
    ...lessonIntroEntryMetas[index],
    component,
    defaultProps: lessonIntroSamples.typical,
    buildMdxSnippet: buildSlideLessonIntroMdx,
    buildJsxSnippet: buildSlideLessonIntroJsx,
  }),
);
