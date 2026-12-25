import type { SlideRegistryEntry } from '../../../../core/types';
import {
  ConceptDefinitionEditorial,
  conceptDefinitionEditorialSampleProps,
  buildConceptDefinitionEditorialMdx,
  buildConceptDefinitionEditorialJsx,
  ConceptDefinitionKinetic,
  conceptDefinitionKineticSampleProps,
  buildConceptDefinitionKineticMdx,
  buildConceptDefinitionKineticJsx,
  ConceptDefinitionBlueprint,
  conceptDefinitionBlueprintSampleProps,
  buildConceptDefinitionBlueprintMdx,
  buildConceptDefinitionBlueprintJsx,
  type ConceptDefinitionEditorialProps,
  type ConceptDefinitionKineticProps,
  type ConceptDefinitionBlueprintProps,
} from './index';
import {
  conceptDefinitionEditorialEntryMeta,
  conceptDefinitionKineticEntryMeta,
  conceptDefinitionBlueprintEntryMeta,
} from './meta';

export const conceptDefinitionEntries: SlideRegistryEntry<any>[] = [
  {
    ...conceptDefinitionEditorialEntryMeta,
    component: ConceptDefinitionEditorial,
    defaultProps: conceptDefinitionEditorialSampleProps,
    buildMdxSnippet: buildConceptDefinitionEditorialMdx,
    buildJsxSnippet: buildConceptDefinitionEditorialJsx,
  } satisfies SlideRegistryEntry<ConceptDefinitionEditorialProps>,
  {
    ...conceptDefinitionKineticEntryMeta,
    component: ConceptDefinitionKinetic,
    defaultProps: conceptDefinitionKineticSampleProps,
    buildMdxSnippet: buildConceptDefinitionKineticMdx,
    buildJsxSnippet: buildConceptDefinitionKineticJsx,
  } satisfies SlideRegistryEntry<ConceptDefinitionKineticProps>,
  {
    ...conceptDefinitionBlueprintEntryMeta,
    component: ConceptDefinitionBlueprint,
    defaultProps: conceptDefinitionBlueprintSampleProps,
    buildMdxSnippet: buildConceptDefinitionBlueprintMdx,
    buildJsxSnippet: buildConceptDefinitionBlueprintJsx,
  } satisfies SlideRegistryEntry<ConceptDefinitionBlueprintProps>,
];
