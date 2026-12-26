import type { SlideRegistryEntry } from '../../../../core/types';
import { PillarGridBlueprint, PillarGridEditorial, PillarGridKinetic } from './index';
import { pillarGridEntryMetas } from './meta';
import { buildSlidePillarGridJsx, buildSlidePillarGridMdx } from './profile';
import { pillarGridSamples } from './samples';

export const pillarGridEntries: SlideRegistryEntry<any>[] = [PillarGridEditorial, PillarGridKinetic, PillarGridBlueprint].map(
  (component, index) => ({
    ...pillarGridEntryMetas[index],
    component,
    defaultProps: pillarGridSamples.typical,
    buildMdxSnippet: buildSlidePillarGridMdx,
    buildJsxSnippet: buildSlidePillarGridJsx,
  }),
);
