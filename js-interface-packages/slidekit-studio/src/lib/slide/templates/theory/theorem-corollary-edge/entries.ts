import type { SlideRegistryEntry } from '../../../../core/types';
import { TheoremCorollaryBlueprint, TheoremCorollaryEditorial, TheoremCorollaryKinetic } from './index';
import { theoremCorollaryEntryMetas } from './meta';
import { buildSlideTheoremCorollaryJsx, buildSlideTheoremCorollaryMdx } from './profile';
import { theoremCorollarySamples } from './samples';

export const theoremCorollaryEdgeEntries: SlideRegistryEntry<any>[] = [TheoremCorollaryEditorial, TheoremCorollaryKinetic, TheoremCorollaryBlueprint].map(
  (component, index) => ({
    ...theoremCorollaryEntryMetas[index],
    component,
    defaultProps: theoremCorollarySamples.typical,
    buildMdxSnippet: buildSlideTheoremCorollaryMdx,
    buildJsxSnippet: buildSlideTheoremCorollaryJsx,
  }),
);
