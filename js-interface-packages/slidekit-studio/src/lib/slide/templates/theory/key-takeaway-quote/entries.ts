import type { SlideRegistryEntry } from '../../../../core/types';
import {
  KeyTakeawayQuoteEditorial,
  keyTakeawayQuoteEditorialSampleProps,
  buildKeyTakeawayQuoteEditorialMdx,
  buildKeyTakeawayQuoteEditorialJsx,
  KeyTakeawayQuoteKinetic,
  keyTakeawayQuoteKineticSampleProps,
  buildKeyTakeawayQuoteKineticMdx,
  buildKeyTakeawayQuoteKineticJsx,
  KeyTakeawayQuoteBlueprint,
  keyTakeawayQuoteBlueprintSampleProps,
  buildKeyTakeawayQuoteBlueprintMdx,
  buildKeyTakeawayQuoteBlueprintJsx,
  type KeyTakeawayQuoteEditorialProps,
  type KeyTakeawayQuoteKineticProps,
  type KeyTakeawayQuoteBlueprintProps,
} from './index';
import {
  keyTakeawayQuoteEditorialEntryMeta,
  keyTakeawayQuoteKineticEntryMeta,
  keyTakeawayQuoteBlueprintEntryMeta,
} from './meta';

export const keyTakeawayQuoteEntries: SlideRegistryEntry<any>[] = [
  {
    ...keyTakeawayQuoteEditorialEntryMeta,
    component: KeyTakeawayQuoteEditorial,
    defaultProps: keyTakeawayQuoteEditorialSampleProps,
    buildMdxSnippet: buildKeyTakeawayQuoteEditorialMdx,
    buildJsxSnippet: buildKeyTakeawayQuoteEditorialJsx,
  } satisfies SlideRegistryEntry<KeyTakeawayQuoteEditorialProps>,
  {
    ...keyTakeawayQuoteKineticEntryMeta,
    component: KeyTakeawayQuoteKinetic,
    defaultProps: keyTakeawayQuoteKineticSampleProps,
    buildMdxSnippet: buildKeyTakeawayQuoteKineticMdx,
    buildJsxSnippet: buildKeyTakeawayQuoteKineticJsx,
  } satisfies SlideRegistryEntry<KeyTakeawayQuoteKineticProps>,
  {
    ...keyTakeawayQuoteBlueprintEntryMeta,
    component: KeyTakeawayQuoteBlueprint,
    defaultProps: keyTakeawayQuoteBlueprintSampleProps,
    buildMdxSnippet: buildKeyTakeawayQuoteBlueprintMdx,
    buildJsxSnippet: buildKeyTakeawayQuoteBlueprintJsx,
  } satisfies SlideRegistryEntry<KeyTakeawayQuoteBlueprintProps>,
];
