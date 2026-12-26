import type { SlideRegistryEntry } from '../../../../core/types';
import { ChemistryReactionBlueprint, ChemistryReactionEditorial, ChemistryReactionKinetic } from './index';
import { chemistryReactionBlueprintEntryMeta, chemistryReactionEditorialEntryMeta, chemistryReactionKineticEntryMeta } from './meta';
import { buildSlideChemistryReactionJsx, buildSlideChemistryReactionMdx } from './profile';
import { chemistryReactionSamples } from './samples';

export const chemistryReactionEntries: SlideRegistryEntry<any>[] = [
  [chemistryReactionEditorialEntryMeta, ChemistryReactionEditorial] as const,
  [chemistryReactionKineticEntryMeta, ChemistryReactionKinetic] as const,
  [chemistryReactionBlueprintEntryMeta, ChemistryReactionBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: chemistryReactionSamples.typical,
  buildMdxSnippet: buildSlideChemistryReactionMdx,
  buildJsxSnippet: buildSlideChemistryReactionJsx,
}));
