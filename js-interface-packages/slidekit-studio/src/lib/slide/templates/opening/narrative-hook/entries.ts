import type { SlideRegistryEntry } from '../../../../core/types';
import {
  NarrativeHookEditorial,
  narrativeHookEditorialSampleProps,
  buildNarrativeHookEditorialMdx,
  buildNarrativeHookEditorialJsx,
  NarrativeHookKinetic,
  narrativeHookKineticSampleProps,
  buildNarrativeHookKineticMdx,
  buildNarrativeHookKineticJsx,
  NarrativeHookBlueprint,
  narrativeHookBlueprintSampleProps,
  buildNarrativeHookBlueprintMdx,
  buildNarrativeHookBlueprintJsx,
  type NarrativeHookEditorialProps,
  type NarrativeHookKineticProps,
  type NarrativeHookBlueprintProps,
} from './index';
import {
  narrativeHookEditorialEntryMeta,
  narrativeHookKineticEntryMeta,
  narrativeHookBlueprintEntryMeta,
} from './meta';

export const narrativeHookEntries: SlideRegistryEntry<any>[] = [
  {
    ...narrativeHookEditorialEntryMeta,
    component: NarrativeHookEditorial,
    defaultProps: narrativeHookEditorialSampleProps,
    buildMdxSnippet: buildNarrativeHookEditorialMdx,
    buildJsxSnippet: buildNarrativeHookEditorialJsx,
  } satisfies SlideRegistryEntry<NarrativeHookEditorialProps>,
  {
    ...narrativeHookKineticEntryMeta,
    component: NarrativeHookKinetic,
    defaultProps: narrativeHookKineticSampleProps,
    buildMdxSnippet: buildNarrativeHookKineticMdx,
    buildJsxSnippet: buildNarrativeHookKineticJsx,
  } satisfies SlideRegistryEntry<NarrativeHookKineticProps>,
  {
    ...narrativeHookBlueprintEntryMeta,
    component: NarrativeHookBlueprint,
    defaultProps: narrativeHookBlueprintSampleProps,
    buildMdxSnippet: buildNarrativeHookBlueprintMdx,
    buildJsxSnippet: buildNarrativeHookBlueprintJsx,
  } satisfies SlideRegistryEntry<NarrativeHookBlueprintProps>,
];
