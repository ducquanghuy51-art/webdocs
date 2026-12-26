import type { SlideRegistryEntry } from '../../../../core/types';
import { StepDerivationBlueprint, StepDerivationEditorial, StepDerivationKinetic } from './index';
import { stepDerivationEntryMetas } from './meta';
import { buildSlideStepDerivationJsx, buildSlideStepDerivationMdx } from './profile';
import { stepDerivationSamples } from './samples';

export const stepDerivationEntries: SlideRegistryEntry<any>[] = [StepDerivationEditorial, StepDerivationKinetic, StepDerivationBlueprint].map(
  (component, index) => ({
    ...stepDerivationEntryMetas[index],
    component,
    defaultProps: stepDerivationSamples.typical,
    buildMdxSnippet: buildSlideStepDerivationMdx,
    buildJsxSnippet: buildSlideStepDerivationJsx,
  }),
);
