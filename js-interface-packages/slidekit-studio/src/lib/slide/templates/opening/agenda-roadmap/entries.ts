import type { SlideRegistryEntry } from '../../../../core/types';
import { AgendaRoadmapBlueprint, AgendaRoadmapEditorial, AgendaRoadmapKinetic } from './index';
import { agendaRoadmapEntryMetas } from './meta';
import { buildSlideAgendaRoadmapJsx, buildSlideAgendaRoadmapMdx } from './profile';
import { agendaRoadmapSamples } from './samples';

export const agendaRoadmapEntries: SlideRegistryEntry<any>[] = [AgendaRoadmapEditorial, AgendaRoadmapKinetic, AgendaRoadmapBlueprint].map(
  (component, index) => ({
    ...agendaRoadmapEntryMetas[index],
    component,
    defaultProps: agendaRoadmapSamples.typical,
    buildMdxSnippet: buildSlideAgendaRoadmapMdx,
    buildJsxSnippet: buildSlideAgendaRoadmapJsx,
  }),
);
