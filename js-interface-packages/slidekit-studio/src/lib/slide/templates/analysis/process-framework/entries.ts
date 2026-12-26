import type { SlideRegistryEntry } from '../../../../core/types';
import { ProcessFrameworkBlueprint, ProcessFrameworkEditorial, ProcessFrameworkKinetic } from './index';
import { processFrameworkEntryMetas } from './meta';
import { buildSlideProcessFrameworkJsx, buildSlideProcessFrameworkMdx } from './profile';
import { processFrameworkSamples } from './samples';

export const processFrameworkEntries: SlideRegistryEntry<any>[] = [ProcessFrameworkEditorial, ProcessFrameworkKinetic, ProcessFrameworkBlueprint].map(
  (component, index) => ({
    ...processFrameworkEntryMetas[index],
    component,
    defaultProps: processFrameworkSamples.typical,
    buildMdxSnippet: buildSlideProcessFrameworkMdx,
    buildJsxSnippet: buildSlideProcessFrameworkJsx,
  }),
);
