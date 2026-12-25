import type { SlideRegistryEntry } from '../../../../core/types';
import { ConceptDefinitionBlueprint, ConceptDefinitionEditorial, ConceptDefinitionKinetic } from './index';
import {
  conceptDefinitionEditorialEntryMeta,
  conceptDefinitionKineticEntryMeta,
  conceptDefinitionBlueprintEntryMeta,
} from './meta';
import { buildSlideConceptDefinitionJsx, buildSlideConceptDefinitionMdx } from './profile';
import { conceptDefinitionSamples } from './samples';

export const conceptDefinitionEntries: SlideRegistryEntry<any>[] = [
  [conceptDefinitionEditorialEntryMeta, ConceptDefinitionEditorial] as const,
  [conceptDefinitionKineticEntryMeta, ConceptDefinitionKinetic] as const,
  [conceptDefinitionBlueprintEntryMeta, ConceptDefinitionBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: conceptDefinitionSamples.typical,
  buildMdxSnippet: buildSlideConceptDefinitionMdx,
  buildJsxSnippet: buildSlideConceptDefinitionJsx,
}));
