import type { SlideRegistryEntry } from '../../../../core/types';
import {
  ChemistryMolecularEditorial,
  chemistryMolecularEditorialSampleProps,
  buildChemistryMolecularEditorialMdx,
  buildChemistryMolecularEditorialJsx,
  ChemistryMolecularKinetic,
  chemistryMolecularKineticSampleProps,
  buildChemistryMolecularKineticMdx,
  buildChemistryMolecularKineticJsx,
  ChemistryMolecularBlueprint,
  chemistryMolecularBlueprintSampleProps,
  buildChemistryMolecularBlueprintMdx,
  buildChemistryMolecularBlueprintJsx,
  type ChemistryMolecularEditorialProps,
  type ChemistryMolecularKineticProps,
  type ChemistryMolecularBlueprintProps,
} from './index';
import {
  chemistryMolecularEditorialEntryMeta,
  chemistryMolecularKineticEntryMeta,
  chemistryMolecularBlueprintEntryMeta,
} from './meta';

export const chemistryMolecularEntries: SlideRegistryEntry<any>[] = [
  {
    ...chemistryMolecularEditorialEntryMeta,
    component: ChemistryMolecularEditorial,
    defaultProps: chemistryMolecularEditorialSampleProps,
    buildMdxSnippet: buildChemistryMolecularEditorialMdx,
    buildJsxSnippet: buildChemistryMolecularEditorialJsx,
  } satisfies SlideRegistryEntry<ChemistryMolecularEditorialProps>,
  {
    ...chemistryMolecularKineticEntryMeta,
    component: ChemistryMolecularKinetic,
    defaultProps: chemistryMolecularKineticSampleProps,
    buildMdxSnippet: buildChemistryMolecularKineticMdx,
    buildJsxSnippet: buildChemistryMolecularKineticJsx,
  } satisfies SlideRegistryEntry<ChemistryMolecularKineticProps>,
  {
    ...chemistryMolecularBlueprintEntryMeta,
    component: ChemistryMolecularBlueprint,
    defaultProps: chemistryMolecularBlueprintSampleProps,
    buildMdxSnippet: buildChemistryMolecularBlueprintMdx,
    buildJsxSnippet: buildChemistryMolecularBlueprintJsx,
  } satisfies SlideRegistryEntry<ChemistryMolecularBlueprintProps>,
];
