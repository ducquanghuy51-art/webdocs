import type { SlideRegistryEntry } from '../../../../core/types';
import {
  LessonIntroEditorial,
  lessonIntroEditorialSampleProps,
  buildLessonIntroEditorialMdx,
  buildLessonIntroEditorialJsx,
  LessonIntroKinetic,
  lessonIntroKineticSampleProps,
  buildLessonIntroKineticMdx,
  buildLessonIntroKineticJsx,
  LessonIntroBlueprint,
  lessonIntroBlueprintSampleProps,
  buildLessonIntroBlueprintMdx,
  buildLessonIntroBlueprintJsx,
  type LessonIntroEditorialProps,
  type LessonIntroKineticProps,
  type LessonIntroBlueprintProps,
} from './index';
import {
  lessonIntroEditorialEntryMeta,
  lessonIntroKineticEntryMeta,
  lessonIntroBlueprintEntryMeta,
} from './meta';

export const lessonIntroEntries: SlideRegistryEntry<any>[] = [
  {
    ...lessonIntroEditorialEntryMeta,
    component: LessonIntroEditorial,
    defaultProps: lessonIntroEditorialSampleProps,
    buildMdxSnippet: buildLessonIntroEditorialMdx,
    buildJsxSnippet: buildLessonIntroEditorialJsx,
  } satisfies SlideRegistryEntry<LessonIntroEditorialProps>,
  {
    ...lessonIntroKineticEntryMeta,
    component: LessonIntroKinetic,
    defaultProps: lessonIntroKineticSampleProps,
    buildMdxSnippet: buildLessonIntroKineticMdx,
    buildJsxSnippet: buildLessonIntroKineticJsx,
  } satisfies SlideRegistryEntry<LessonIntroKineticProps>,
  {
    ...lessonIntroBlueprintEntryMeta,
    component: LessonIntroBlueprint,
    defaultProps: lessonIntroBlueprintSampleProps,
    buildMdxSnippet: buildLessonIntroBlueprintMdx,
    buildJsxSnippet: buildLessonIntroBlueprintJsx,
  } satisfies SlideRegistryEntry<LessonIntroBlueprintProps>,
];
