import type { SlideRegistryEntry } from '../../../../core/types';
import {
  TimelineEvolutionEditorial,
  timelineEvolutionEditorialSampleProps,
  buildTimelineEvolutionEditorialMdx,
  buildTimelineEvolutionEditorialJsx,
  TimelineEvolutionKinetic,
  timelineEvolutionKineticSampleProps,
  buildTimelineEvolutionKineticMdx,
  buildTimelineEvolutionKineticJsx,
  TimelineEvolutionBlueprint,
  timelineEvolutionBlueprintSampleProps,
  buildTimelineEvolutionBlueprintMdx,
  buildTimelineEvolutionBlueprintJsx,
  type TimelineEvolutionEditorialProps,
  type TimelineEvolutionKineticProps,
  type TimelineEvolutionBlueprintProps,
} from './index';
import {
  timelineEvolutionEditorialEntryMeta,
  timelineEvolutionKineticEntryMeta,
  timelineEvolutionBlueprintEntryMeta,
} from './meta';

export const timelineEvolutionEntries: SlideRegistryEntry<any>[] = [
  {
    ...timelineEvolutionEditorialEntryMeta,
    component: TimelineEvolutionEditorial,
    defaultProps: timelineEvolutionEditorialSampleProps,
    buildMdxSnippet: buildTimelineEvolutionEditorialMdx,
    buildJsxSnippet: buildTimelineEvolutionEditorialJsx,
  } satisfies SlideRegistryEntry<TimelineEvolutionEditorialProps>,
  {
    ...timelineEvolutionKineticEntryMeta,
    component: TimelineEvolutionKinetic,
    defaultProps: timelineEvolutionKineticSampleProps,
    buildMdxSnippet: buildTimelineEvolutionKineticMdx,
    buildJsxSnippet: buildTimelineEvolutionKineticJsx,
  } satisfies SlideRegistryEntry<TimelineEvolutionKineticProps>,
  {
    ...timelineEvolutionBlueprintEntryMeta,
    component: TimelineEvolutionBlueprint,
    defaultProps: timelineEvolutionBlueprintSampleProps,
    buildMdxSnippet: buildTimelineEvolutionBlueprintMdx,
    buildJsxSnippet: buildTimelineEvolutionBlueprintJsx,
  } satisfies SlideRegistryEntry<TimelineEvolutionBlueprintProps>,
];
