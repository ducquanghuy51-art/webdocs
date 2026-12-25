import type { SlideRegistryEntry } from '../../../../core/types';
import {
  StepDerivationEditorial,
  stepDerivationEditorialSampleProps,
  buildStepDerivationEditorialMdx,
  buildStepDerivationEditorialJsx,
  StepDerivationKinetic,
  stepDerivationKineticSampleProps,
  buildStepDerivationKineticMdx,
  buildStepDerivationKineticJsx,
  StepDerivationBlueprint,
  stepDerivationBlueprintSampleProps,
  buildStepDerivationBlueprintMdx,
  buildStepDerivationBlueprintJsx,
  type StepDerivationEditorialProps,
  type StepDerivationKineticProps,
  type StepDerivationBlueprintProps,
} from './index';
import {
  stepDerivationEditorialEntryMeta,
  stepDerivationKineticEntryMeta,
  stepDerivationBlueprintEntryMeta,
} from './meta';

export const stepDerivationEntries: SlideRegistryEntry<any>[] = [
  {
    ...stepDerivationEditorialEntryMeta,
    component: StepDerivationEditorial,
    defaultProps: stepDerivationEditorialSampleProps,
    buildMdxSnippet: buildStepDerivationEditorialMdx,
    buildJsxSnippet: buildStepDerivationEditorialJsx,
  } satisfies SlideRegistryEntry<StepDerivationEditorialProps>,
  {
    ...stepDerivationKineticEntryMeta,
    component: StepDerivationKinetic,
    defaultProps: stepDerivationKineticSampleProps,
    buildMdxSnippet: buildStepDerivationKineticMdx,
    buildJsxSnippet: buildStepDerivationKineticJsx,
  } satisfies SlideRegistryEntry<StepDerivationKineticProps>,
  {
    ...stepDerivationBlueprintEntryMeta,
    component: StepDerivationBlueprint,
    defaultProps: stepDerivationBlueprintSampleProps,
    buildMdxSnippet: buildStepDerivationBlueprintMdx,
    buildJsxSnippet: buildStepDerivationBlueprintJsx,
  } satisfies SlideRegistryEntry<StepDerivationBlueprintProps>,
];
