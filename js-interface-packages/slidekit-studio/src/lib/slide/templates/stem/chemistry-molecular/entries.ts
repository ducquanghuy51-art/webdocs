import type { SlideRegistryEntry } from '../../../../core/types';
import { ChemistryMolecularBlueprint, ChemistryMolecularEditorial, ChemistryMolecularKinetic } from './index';
import { chemistryMolecularBlueprintEntryMeta, chemistryMolecularEditorialEntryMeta, chemistryMolecularKineticEntryMeta } from './meta';
import { buildSlideChemistryMolecularJsx, buildSlideChemistryMolecularMdx } from './profile';
import { chemistryMolecularSamples } from './samples';

export const chemistryMolecularEntries: SlideRegistryEntry<any>[] = [
  [chemistryMolecularEditorialEntryMeta, ChemistryMolecularEditorial] as const,
  [chemistryMolecularKineticEntryMeta, ChemistryMolecularKinetic] as const,
  [chemistryMolecularBlueprintEntryMeta, ChemistryMolecularBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: chemistryMolecularSamples.typical,
  buildMdxSnippet: buildSlideChemistryMolecularMdx,
  buildJsxSnippet: buildSlideChemistryMolecularJsx,
}));
