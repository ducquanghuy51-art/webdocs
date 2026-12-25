import type { SlideRegistryEntry } from '../../../../core/types';
import {
  TheoremProofEditorial,
  theoremProofEditorialSampleProps,
  buildTheoremProofEditorialMdx,
  buildTheoremProofEditorialJsx,
  TheoremProofKinetic,
  theoremProofKineticSampleProps,
  buildTheoremProofKineticMdx,
  buildTheoremProofKineticJsx,
  TheoremProofBlueprint,
  theoremProofBlueprintSampleProps,
  buildTheoremProofBlueprintMdx,
  buildTheoremProofBlueprintJsx,
  type TheoremProofEditorialProps,
  type TheoremProofKineticProps,
  type TheoremProofBlueprintProps,
} from './index';
import {
  theoremProofEditorialEntryMeta,
  theoremProofKineticEntryMeta,
  theoremProofBlueprintEntryMeta,
} from './meta';

export const theoremProofEntries: SlideRegistryEntry<any>[] = [
  {
    ...theoremProofEditorialEntryMeta,
    component: TheoremProofEditorial,
    defaultProps: theoremProofEditorialSampleProps,
    buildMdxSnippet: buildTheoremProofEditorialMdx,
    buildJsxSnippet: buildTheoremProofEditorialJsx,
  } satisfies SlideRegistryEntry<TheoremProofEditorialProps>,
  {
    ...theoremProofKineticEntryMeta,
    component: TheoremProofKinetic,
    defaultProps: theoremProofKineticSampleProps,
    buildMdxSnippet: buildTheoremProofKineticMdx,
    buildJsxSnippet: buildTheoremProofKineticJsx,
  } satisfies SlideRegistryEntry<TheoremProofKineticProps>,
  {
    ...theoremProofBlueprintEntryMeta,
    component: TheoremProofBlueprint,
    defaultProps: theoremProofBlueprintSampleProps,
    buildMdxSnippet: buildTheoremProofBlueprintMdx,
    buildJsxSnippet: buildTheoremProofBlueprintJsx,
  } satisfies SlideRegistryEntry<TheoremProofBlueprintProps>,
];
