import type { SlideRegistryEntry } from '../../../../core/types';
import { ClosingQaBlueprint, ClosingQaEditorial, ClosingQaKinetic } from './index';
import { closingQaEntryMetas } from './meta';
import { buildSlideClosingQaJsx, buildSlideClosingQaMdx } from './profile';
import { closingQaSamples } from './samples';

export const closingQaEntries: SlideRegistryEntry<any>[] = [ClosingQaEditorial, ClosingQaKinetic, ClosingQaBlueprint].map(
  (component, index) => ({
    ...closingQaEntryMetas[index],
    component,
    defaultProps: closingQaSamples.typical,
    buildMdxSnippet: buildSlideClosingQaMdx,
    buildJsxSnippet: buildSlideClosingQaJsx,
  }),
);
