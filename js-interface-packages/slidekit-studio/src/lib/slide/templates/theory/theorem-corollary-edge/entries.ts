import type { SlideRegistryEntry } from '../../../../core/types';
import {
  TheoremCorollaryEditorial,
  theoremCorollaryEditorialSampleProps,
  buildTheoremCorollaryEditorialMdx,
  buildTheoremCorollaryEditorialJsx,
  TheoremCorollaryKinetic,
  theoremCorollaryKineticSampleProps,
  buildTheoremCorollaryKineticMdx,
  buildTheoremCorollaryKineticJsx,
  TheoremCorollaryBlueprint,
  theoremCorollaryBlueprintSampleProps,
  buildTheoremCorollaryBlueprintMdx,
  buildTheoremCorollaryBlueprintJsx,
  type TheoremCorollaryEditorialProps,
  type TheoremCorollaryKineticProps,
  type TheoremCorollaryBlueprintProps,
} from './index';
import {
  theoremCorollaryEdgeEditorialEntryMeta,
  theoremCorollaryEdgeKineticEntryMeta,
  theoremCorollaryEdgeBlueprintEntryMeta,
} from './meta';

export const theoremCorollaryEdgeEntries: SlideRegistryEntry<any>[] = [
  {
    ...theoremCorollaryEdgeEditorialEntryMeta,
    component: TheoremCorollaryEditorial,
    defaultProps: theoremCorollaryEditorialSampleProps,
    buildMdxSnippet: buildTheoremCorollaryEditorialMdx,
    buildJsxSnippet: buildTheoremCorollaryEditorialJsx,
  } satisfies SlideRegistryEntry<TheoremCorollaryEditorialProps>,
  {
    ...theoremCorollaryEdgeKineticEntryMeta,
    component: TheoremCorollaryKinetic,
    defaultProps: theoremCorollaryKineticSampleProps,
    buildMdxSnippet: buildTheoremCorollaryKineticMdx,
    buildJsxSnippet: buildTheoremCorollaryKineticJsx,
  } satisfies SlideRegistryEntry<TheoremCorollaryKineticProps>,
  {
    ...theoremCorollaryEdgeBlueprintEntryMeta,
    component: TheoremCorollaryBlueprint,
    defaultProps: theoremCorollaryBlueprintSampleProps,
    buildMdxSnippet: buildTheoremCorollaryBlueprintMdx,
    buildJsxSnippet: buildTheoremCorollaryBlueprintJsx,
  } satisfies SlideRegistryEntry<TheoremCorollaryBlueprintProps>,
];
