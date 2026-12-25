import type { SlideRegistryEntry } from '../../../../core/types';
import {
  SummaryChecklistEditorial,
  summaryChecklistEditorialSampleProps,
  buildSummaryChecklistEditorialMdx,
  buildSummaryChecklistEditorialJsx,
  SummaryChecklistKinetic,
  summaryChecklistKineticSampleProps,
  buildSummaryChecklistKineticMdx,
  buildSummaryChecklistKineticJsx,
  SummaryChecklistBlueprint,
  summaryChecklistBlueprintSampleProps,
  buildSummaryChecklistBlueprintMdx,
  buildSummaryChecklistBlueprintJsx,
  type SummaryChecklistEditorialProps,
  type SummaryChecklistKineticProps,
  type SummaryChecklistBlueprintProps,
} from './index';
import {
  summaryChecklistEditorialEntryMeta,
  summaryChecklistKineticEntryMeta,
  summaryChecklistBlueprintEntryMeta,
} from './meta';

export const summaryChecklistEntries: SlideRegistryEntry<any>[] = [
  {
    ...summaryChecklistEditorialEntryMeta,
    component: SummaryChecklistEditorial,
    defaultProps: summaryChecklistEditorialSampleProps,
    buildMdxSnippet: buildSummaryChecklistEditorialMdx,
    buildJsxSnippet: buildSummaryChecklistEditorialJsx,
  } satisfies SlideRegistryEntry<SummaryChecklistEditorialProps>,
  {
    ...summaryChecklistKineticEntryMeta,
    component: SummaryChecklistKinetic,
    defaultProps: summaryChecklistKineticSampleProps,
    buildMdxSnippet: buildSummaryChecklistKineticMdx,
    buildJsxSnippet: buildSummaryChecklistKineticJsx,
  } satisfies SlideRegistryEntry<SummaryChecklistKineticProps>,
  {
    ...summaryChecklistBlueprintEntryMeta,
    component: SummaryChecklistBlueprint,
    defaultProps: summaryChecklistBlueprintSampleProps,
    buildMdxSnippet: buildSummaryChecklistBlueprintMdx,
    buildJsxSnippet: buildSummaryChecklistBlueprintJsx,
  } satisfies SlideRegistryEntry<SummaryChecklistBlueprintProps>,
];
