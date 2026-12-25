import type { SlideRegistryEntry } from '../../../../core/types';
import {
  ClosingQaEditorial,
  closingQaEditorialSampleProps,
  buildClosingQaEditorialMdx,
  buildClosingQaEditorialJsx,
  ClosingQaKinetic,
  closingQaKineticSampleProps,
  buildClosingQaKineticMdx,
  buildClosingQaKineticJsx,
  ClosingQaBlueprint,
  closingQaBlueprintSampleProps,
  buildClosingQaBlueprintMdx,
  buildClosingQaBlueprintJsx,
  type ClosingQaEditorialProps,
  type ClosingQaKineticProps,
  type ClosingQaBlueprintProps,
} from './index';
import {
  closingQaEditorialEntryMeta,
  closingQaKineticEntryMeta,
  closingQaBlueprintEntryMeta,
} from './meta';

export const closingQaEntries: SlideRegistryEntry<any>[] = [
  {
    ...closingQaEditorialEntryMeta,
    component: ClosingQaEditorial,
    defaultProps: closingQaEditorialSampleProps,
    buildMdxSnippet: buildClosingQaEditorialMdx,
    buildJsxSnippet: buildClosingQaEditorialJsx,
  } satisfies SlideRegistryEntry<ClosingQaEditorialProps>,
  {
    ...closingQaKineticEntryMeta,
    component: ClosingQaKinetic,
    defaultProps: closingQaKineticSampleProps,
    buildMdxSnippet: buildClosingQaKineticMdx,
    buildJsxSnippet: buildClosingQaKineticJsx,
  } satisfies SlideRegistryEntry<ClosingQaKineticProps>,
  {
    ...closingQaBlueprintEntryMeta,
    component: ClosingQaBlueprint,
    defaultProps: closingQaBlueprintSampleProps,
    buildMdxSnippet: buildClosingQaBlueprintMdx,
    buildJsxSnippet: buildClosingQaBlueprintJsx,
  } satisfies SlideRegistryEntry<ClosingQaBlueprintProps>,
];
