import type { SlideRegistryEntry } from '../../../../core/types';
import { SummaryChecklistBlueprint, SummaryChecklistEditorial, SummaryChecklistKinetic } from './index';
import { summaryChecklistEntryMetas } from './meta';
import { buildSlideSummaryChecklistJsx, buildSlideSummaryChecklistMdx } from './profile';
import { summaryChecklistSamples } from './samples';

export const summaryChecklistEntries: SlideRegistryEntry<any>[] = [SummaryChecklistEditorial, SummaryChecklistKinetic, SummaryChecklistBlueprint].map(
  (component, index) => ({
    ...summaryChecklistEntryMetas[index],
    component,
    defaultProps: summaryChecklistSamples.typical,
    buildMdxSnippet: buildSlideSummaryChecklistMdx,
    buildJsxSnippet: buildSlideSummaryChecklistJsx,
  }),
);
