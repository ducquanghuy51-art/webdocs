import type { SlideRegistryEntry } from '../../../../core/types';
import { NarrativeHookBlueprint, NarrativeHookEditorial, NarrativeHookKinetic } from './index';
import { narrativeHookEntryMetas } from './meta';
import { buildSlideNarrativeHookJsx, buildSlideNarrativeHookMdx } from './profile';
import { narrativeHookSamples } from './samples';

export const narrativeHookEntries: SlideRegistryEntry<any>[] = [NarrativeHookEditorial, NarrativeHookKinetic, NarrativeHookBlueprint].map(
  (component, index) => ({
    ...narrativeHookEntryMetas[index],
    component,
    defaultProps: narrativeHookSamples.typical,
    buildMdxSnippet: buildSlideNarrativeHookMdx,
    buildJsxSnippet: buildSlideNarrativeHookJsx,
  }),
);
