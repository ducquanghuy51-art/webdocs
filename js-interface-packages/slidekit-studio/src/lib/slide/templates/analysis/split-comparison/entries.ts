import type { SlideRegistryEntry } from '../../../../core/types';
import { SplitComparisonBlueprint, SplitComparisonEditorial, SplitComparisonKinetic } from './index';
import { splitComparisonEntryMetas } from './meta';
import { buildSlideSplitComparisonJsx, buildSlideSplitComparisonMdx } from './profile';
import { splitComparisonSamples } from './samples';

export const splitComparisonEntries: SlideRegistryEntry<any>[] = [SplitComparisonEditorial, SplitComparisonKinetic, SplitComparisonBlueprint].map(
  (component, index) => ({
    ...splitComparisonEntryMetas[index],
    component,
    defaultProps: splitComparisonSamples.typical,
    buildMdxSnippet: buildSlideSplitComparisonMdx,
    buildJsxSnippet: buildSlideSplitComparisonJsx,
  }),
);
