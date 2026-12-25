import type { SlideRegistryEntry } from '../../../../core/types';
import {
  AgendaRoadmapEditorial,
  agendaRoadmapEditorialSampleProps,
  buildAgendaRoadmapEditorialMdx,
  buildAgendaRoadmapEditorialJsx,
  AgendaRoadmapKinetic,
  agendaRoadmapKineticSampleProps,
  buildAgendaRoadmapKineticMdx,
  buildAgendaRoadmapKineticJsx,
  AgendaRoadmapBlueprint,
  agendaRoadmapBlueprintSampleProps,
  buildAgendaRoadmapBlueprintMdx,
  buildAgendaRoadmapBlueprintJsx,
  type AgendaRoadmapEditorialProps,
  type AgendaRoadmapKineticProps,
  type AgendaRoadmapBlueprintProps,
} from './index';
import {
  agendaRoadmapEditorialEntryMeta,
  agendaRoadmapKineticEntryMeta,
  agendaRoadmapBlueprintEntryMeta,
} from './meta';

export const agendaRoadmapEntries: SlideRegistryEntry<any>[] = [
  {
    ...agendaRoadmapEditorialEntryMeta,
    component: AgendaRoadmapEditorial,
    defaultProps: agendaRoadmapEditorialSampleProps,
    buildMdxSnippet: buildAgendaRoadmapEditorialMdx,
    buildJsxSnippet: buildAgendaRoadmapEditorialJsx,
  } satisfies SlideRegistryEntry<AgendaRoadmapEditorialProps>,
  {
    ...agendaRoadmapKineticEntryMeta,
    component: AgendaRoadmapKinetic,
    defaultProps: agendaRoadmapKineticSampleProps,
    buildMdxSnippet: buildAgendaRoadmapKineticMdx,
    buildJsxSnippet: buildAgendaRoadmapKineticJsx,
  } satisfies SlideRegistryEntry<AgendaRoadmapKineticProps>,
  {
    ...agendaRoadmapBlueprintEntryMeta,
    component: AgendaRoadmapBlueprint,
    defaultProps: agendaRoadmapBlueprintSampleProps,
    buildMdxSnippet: buildAgendaRoadmapBlueprintMdx,
    buildJsxSnippet: buildAgendaRoadmapBlueprintJsx,
  } satisfies SlideRegistryEntry<AgendaRoadmapBlueprintProps>,
];
