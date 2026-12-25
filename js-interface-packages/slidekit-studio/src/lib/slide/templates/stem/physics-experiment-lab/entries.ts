import type { SlideRegistryEntry } from '../../../../core/types';
import {
  PhysicsExperimentLabEditorial,
  physicsExperimentLabEditorialSampleProps,
  buildPhysicsExperimentLabEditorialMdx,
  buildPhysicsExperimentLabEditorialJsx,
  PhysicsExperimentLabKinetic,
  physicsExperimentLabKineticSampleProps,
  buildPhysicsExperimentLabKineticMdx,
  buildPhysicsExperimentLabKineticJsx,
  PhysicsExperimentLabBlueprint,
  physicsExperimentLabBlueprintSampleProps,
  buildPhysicsExperimentLabBlueprintMdx,
  buildPhysicsExperimentLabBlueprintJsx,
  type PhysicsExperimentLabEditorialProps,
  type PhysicsExperimentLabKineticProps,
  type PhysicsExperimentLabBlueprintProps,
} from './index';
import {
  physicsExperimentLabEditorialEntryMeta,
  physicsExperimentLabKineticEntryMeta,
  physicsExperimentLabBlueprintEntryMeta,
} from './meta';

export const physicsExperimentLabEntries: SlideRegistryEntry<any>[] = [
  {
    ...physicsExperimentLabEditorialEntryMeta,
    component: PhysicsExperimentLabEditorial,
    defaultProps: physicsExperimentLabEditorialSampleProps,
    buildMdxSnippet: buildPhysicsExperimentLabEditorialMdx,
    buildJsxSnippet: buildPhysicsExperimentLabEditorialJsx,
  } satisfies SlideRegistryEntry<PhysicsExperimentLabEditorialProps>,
  {
    ...physicsExperimentLabKineticEntryMeta,
    component: PhysicsExperimentLabKinetic,
    defaultProps: physicsExperimentLabKineticSampleProps,
    buildMdxSnippet: buildPhysicsExperimentLabKineticMdx,
    buildJsxSnippet: buildPhysicsExperimentLabKineticJsx,
  } satisfies SlideRegistryEntry<PhysicsExperimentLabKineticProps>,
  {
    ...physicsExperimentLabBlueprintEntryMeta,
    component: PhysicsExperimentLabBlueprint,
    defaultProps: physicsExperimentLabBlueprintSampleProps,
    buildMdxSnippet: buildPhysicsExperimentLabBlueprintMdx,
    buildJsxSnippet: buildPhysicsExperimentLabBlueprintJsx,
  } satisfies SlideRegistryEntry<PhysicsExperimentLabBlueprintProps>,
];
