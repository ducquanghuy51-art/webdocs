import type { SlideRegistryEntry } from '../../../../core/types';
import {
  ChemistryReactionEditorial,
  chemistryReactionEditorialSampleProps,
  buildChemistryReactionEditorialMdx,
  buildChemistryReactionEditorialJsx,
  ChemistryReactionKinetic,
  chemistryReactionKineticSampleProps,
  buildChemistryReactionKineticMdx,
  buildChemistryReactionKineticJsx,
  ChemistryReactionBlueprint,
  chemistryReactionBlueprintSampleProps,
  buildChemistryReactionBlueprintMdx,
  buildChemistryReactionBlueprintJsx,
  type ChemistryReactionEditorialProps,
  type ChemistryReactionKineticProps,
  type ChemistryReactionBlueprintProps,
} from './index';
import {
  chemistryReactionEditorialEntryMeta,
  chemistryReactionKineticEntryMeta,
  chemistryReactionBlueprintEntryMeta,
} from './meta';

export const chemistryReactionEntries: SlideRegistryEntry<any>[] = [
  {
    ...chemistryReactionEditorialEntryMeta,
    component: ChemistryReactionEditorial,
    defaultProps: chemistryReactionEditorialSampleProps,
    buildMdxSnippet: buildChemistryReactionEditorialMdx,
    buildJsxSnippet: buildChemistryReactionEditorialJsx,
  } satisfies SlideRegistryEntry<ChemistryReactionEditorialProps>,
  {
    ...chemistryReactionKineticEntryMeta,
    component: ChemistryReactionKinetic,
    defaultProps: chemistryReactionKineticSampleProps,
    buildMdxSnippet: buildChemistryReactionKineticMdx,
    buildJsxSnippet: buildChemistryReactionKineticJsx,
  } satisfies SlideRegistryEntry<ChemistryReactionKineticProps>,
  {
    ...chemistryReactionBlueprintEntryMeta,
    component: ChemistryReactionBlueprint,
    defaultProps: chemistryReactionBlueprintSampleProps,
    buildMdxSnippet: buildChemistryReactionBlueprintMdx,
    buildJsxSnippet: buildChemistryReactionBlueprintJsx,
  } satisfies SlideRegistryEntry<ChemistryReactionBlueprintProps>,
];
