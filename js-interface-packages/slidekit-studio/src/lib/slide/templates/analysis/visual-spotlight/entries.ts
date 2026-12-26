import type { SlideRegistryEntry } from '../../../../core/types';
import { VisualSpotlightBlueprint, VisualSpotlightEditorial, VisualSpotlightKinetic } from './index';
import { visualSpotlightEntryMetas } from './meta';
import { buildSlideVisualSpotlightJsx, buildSlideVisualSpotlightMdx } from './profile';
import { visualSpotlightSamples } from './samples';

export const visualSpotlightEntries: SlideRegistryEntry<any>[] = [VisualSpotlightEditorial, VisualSpotlightKinetic, VisualSpotlightBlueprint].map(
  (component, index) => ({
    ...visualSpotlightEntryMetas[index],
    component,
    defaultProps: visualSpotlightSamples.typical,
    buildMdxSnippet: buildSlideVisualSpotlightMdx,
    buildJsxSnippet: buildSlideVisualSpotlightJsx,
  }),
);
