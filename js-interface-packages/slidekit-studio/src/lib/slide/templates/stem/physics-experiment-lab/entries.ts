import type { SlideRegistryEntry } from '../../../../core/types';
import { PhysicsExperimentLabBlueprint, PhysicsExperimentLabEditorial, PhysicsExperimentLabKinetic } from './index';
import { physicsExperimentLabBlueprintEntryMeta, physicsExperimentLabEditorialEntryMeta, physicsExperimentLabKineticEntryMeta } from './meta';
import { buildSlidePhysicsExperimentLabJsx, buildSlidePhysicsExperimentLabMdx } from './profile';
import { physicsExperimentLabSamples } from './samples';

export const physicsExperimentLabEntries: SlideRegistryEntry<any>[] = [
  [physicsExperimentLabEditorialEntryMeta, PhysicsExperimentLabEditorial] as const,
  [physicsExperimentLabKineticEntryMeta, PhysicsExperimentLabKinetic] as const,
  [physicsExperimentLabBlueprintEntryMeta, PhysicsExperimentLabBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: physicsExperimentLabSamples.typical,
  buildMdxSnippet: buildSlidePhysicsExperimentLabMdx,
  buildJsxSnippet: buildSlidePhysicsExperimentLabJsx,
}));
