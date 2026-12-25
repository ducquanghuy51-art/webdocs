import type { SlideRegistryEntry } from '../../../../core/types';
import {
  SplitComparisonEditorial,
  splitComparisonEditorialSampleProps,
  buildSplitComparisonEditorialMdx,
  buildSplitComparisonEditorialJsx,
  SplitComparisonKinetic,
  splitComparisonKineticSampleProps,
  buildSplitComparisonKineticMdx,
  buildSplitComparisonKineticJsx,
  SplitComparisonBlueprint,
  splitComparisonBlueprintSampleProps,
  buildSplitComparisonBlueprintMdx,
  buildSplitComparisonBlueprintJsx,
  type SplitComparisonEditorialProps,
  type SplitComparisonKineticProps,
  type SplitComparisonBlueprintProps,
} from './index';
import {
  splitComparisonEditorialEntryMeta,
  splitComparisonKineticEntryMeta,
  splitComparisonBlueprintEntryMeta,
} from './meta';

export const splitComparisonEntries: SlideRegistryEntry<any>[] = [
  {
    ...splitComparisonEditorialEntryMeta,
    component: SplitComparisonEditorial,
    defaultProps: splitComparisonEditorialSampleProps,
    buildMdxSnippet: buildSplitComparisonEditorialMdx,
    buildJsxSnippet: buildSplitComparisonEditorialJsx,
  } satisfies SlideRegistryEntry<SplitComparisonEditorialProps>,
  {
    ...splitComparisonKineticEntryMeta,
    component: SplitComparisonKinetic,
    defaultProps: splitComparisonKineticSampleProps,
    buildMdxSnippet: buildSplitComparisonKineticMdx,
    buildJsxSnippet: buildSplitComparisonKineticJsx,
  } satisfies SlideRegistryEntry<SplitComparisonKineticProps>,
  {
    ...splitComparisonBlueprintEntryMeta,
    component: SplitComparisonBlueprint,
    defaultProps: splitComparisonBlueprintSampleProps,
    buildMdxSnippet: buildSplitComparisonBlueprintMdx,
    buildJsxSnippet: buildSplitComparisonBlueprintJsx,
  } satisfies SlideRegistryEntry<SplitComparisonBlueprintProps>,
];
