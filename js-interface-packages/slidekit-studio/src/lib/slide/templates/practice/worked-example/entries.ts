import type { SlideRegistryEntry } from '../../../../core/types';
import { WorkedExampleBlueprint, WorkedExampleEditorial, WorkedExampleKinetic } from './index';
import { workedExampleEntryMetas } from './meta';
import { buildSlideWorkedExampleJsx, buildSlideWorkedExampleMdx } from './profile';
import { workedExampleSamples } from './samples';

export const workedExampleEntries: SlideRegistryEntry<any>[] = [WorkedExampleEditorial, WorkedExampleKinetic, WorkedExampleBlueprint].map(
  (component, index) => ({
    ...workedExampleEntryMetas[index],
    component,
    defaultProps: workedExampleSamples.typical,
    buildMdxSnippet: buildSlideWorkedExampleMdx,
    buildJsxSnippet: buildSlideWorkedExampleJsx,
  }),
);
