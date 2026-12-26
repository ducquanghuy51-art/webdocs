import type { SlideRegistryEntry } from '../../../../core/types';
import { TimelineEvolutionBlueprint, TimelineEvolutionEditorial, TimelineEvolutionKinetic } from './index';
import { timelineEvolutionEntryMetas } from './meta';
import { buildSlideTimelineEvolutionJsx, buildSlideTimelineEvolutionMdx } from './profile';
import { timelineEvolutionSamples } from './samples';

export const timelineEvolutionEntries: SlideRegistryEntry<any>[] = [TimelineEvolutionEditorial, TimelineEvolutionKinetic, TimelineEvolutionBlueprint].map(
  (component, index) => ({
    ...timelineEvolutionEntryMetas[index],
    component,
    defaultProps: timelineEvolutionSamples.typical,
    buildMdxSnippet: buildSlideTimelineEvolutionMdx,
    buildJsxSnippet: buildSlideTimelineEvolutionJsx,
  }),
);
