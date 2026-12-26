import type { SlideRegistryEntry } from '../../../../core/types';
import { SystemArchitectureBlueprint, SystemArchitectureEditorial, SystemArchitectureKinetic } from './index';
import { systemArchitectureEntryMetas } from './meta';
import { buildSlideSystemArchitectureJsx, buildSlideSystemArchitectureMdx } from './profile';
import { systemArchitectureSamples } from './samples';

export const systemArchitectureEntries: SlideRegistryEntry<any>[] = [SystemArchitectureEditorial, SystemArchitectureKinetic, SystemArchitectureBlueprint].map(
  (component, index) => ({
    ...systemArchitectureEntryMetas[index],
    component,
    defaultProps: systemArchitectureSamples.typical,
    buildMdxSnippet: buildSlideSystemArchitectureMdx,
    buildJsxSnippet: buildSlideSystemArchitectureJsx,
  }),
);
