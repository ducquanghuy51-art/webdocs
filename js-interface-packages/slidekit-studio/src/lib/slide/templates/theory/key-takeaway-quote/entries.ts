import type { SlideRegistryEntry } from '../../../../core/types';
import { KeyTakeawayQuoteBlueprint, KeyTakeawayQuoteEditorial, KeyTakeawayQuoteKinetic } from './index';
import { keyTakeawayQuoteEntryMetas } from './meta';
import { buildSlideKeyTakeawayQuoteJsx, buildSlideKeyTakeawayQuoteMdx } from './profile';
import { keyTakeawayQuoteSamples } from './samples';

export const keyTakeawayQuoteEntries: SlideRegistryEntry<any>[] = [KeyTakeawayQuoteEditorial, KeyTakeawayQuoteKinetic, KeyTakeawayQuoteBlueprint].map(
  (component, index) => ({
    ...keyTakeawayQuoteEntryMetas[index],
    component,
    defaultProps: keyTakeawayQuoteSamples.typical,
    buildMdxSnippet: buildSlideKeyTakeawayQuoteMdx,
    buildJsxSnippet: buildSlideKeyTakeawayQuoteJsx,
  }),
);
