import type { SlideRegistryEntry } from '../../../../core/types';
import { TheoremProofBlueprint, TheoremProofEditorial, TheoremProofKinetic } from './index';
import { theoremProofEntryMetas } from './meta';
import { buildSlideTheoremProofJsx, buildSlideTheoremProofMdx } from './profile';
import { theoremProofSamples } from './samples';

export const theoremProofEntries: SlideRegistryEntry<any>[] = [TheoremProofEditorial, TheoremProofKinetic, TheoremProofBlueprint].map(
  (component, index) => ({
    ...theoremProofEntryMetas[index],
    component,
    defaultProps: theoremProofSamples.typical,
    buildMdxSnippet: buildSlideTheoremProofMdx,
    buildJsxSnippet: buildSlideTheoremProofJsx,
  }),
);
