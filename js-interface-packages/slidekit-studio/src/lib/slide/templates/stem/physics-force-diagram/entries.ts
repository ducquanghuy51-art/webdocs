import type { SlideRegistryEntry } from '../../../../core/types';
import { PhysicsForceDiagramBlueprint, PhysicsForceDiagramEditorial, PhysicsForceDiagramKinetic } from './index';
import { physicsForceDiagramBlueprintEntryMeta, physicsForceDiagramEditorialEntryMeta, physicsForceDiagramKineticEntryMeta } from './meta';
import { buildSlidePhysicsForceDiagramJsx, buildSlidePhysicsForceDiagramMdx } from './profile';
import { physicsForceDiagramSamples } from './samples';

export const physicsForceDiagramEntries: SlideRegistryEntry<any>[] = [
  [physicsForceDiagramEditorialEntryMeta, PhysicsForceDiagramEditorial] as const,
  [physicsForceDiagramKineticEntryMeta, PhysicsForceDiagramKinetic] as const,
  [physicsForceDiagramBlueprintEntryMeta, PhysicsForceDiagramBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: physicsForceDiagramSamples.typical,
  buildMdxSnippet: buildSlidePhysicsForceDiagramMdx,
  buildJsxSnippet: buildSlidePhysicsForceDiagramJsx,
}));
