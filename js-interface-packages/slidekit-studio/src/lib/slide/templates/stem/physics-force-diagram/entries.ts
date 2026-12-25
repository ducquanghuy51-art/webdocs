import type { SlideRegistryEntry } from '../../../../core/types';
import {
  PhysicsForceDiagramEditorial,
  physicsForceDiagramEditorialSampleProps,
  buildPhysicsForceDiagramEditorialMdx,
  buildPhysicsForceDiagramEditorialJsx,
  PhysicsForceDiagramKinetic,
  physicsForceDiagramKineticSampleProps,
  buildPhysicsForceDiagramKineticMdx,
  buildPhysicsForceDiagramKineticJsx,
  PhysicsForceDiagramBlueprint,
  physicsForceDiagramBlueprintSampleProps,
  buildPhysicsForceDiagramBlueprintMdx,
  buildPhysicsForceDiagramBlueprintJsx,
  type PhysicsForceDiagramEditorialProps,
  type PhysicsForceDiagramKineticProps,
  type PhysicsForceDiagramBlueprintProps,
} from './index';
import {
  physicsForceDiagramEditorialEntryMeta,
  physicsForceDiagramKineticEntryMeta,
  physicsForceDiagramBlueprintEntryMeta,
} from './meta';

export const physicsForceDiagramEntries: SlideRegistryEntry<any>[] = [
  {
    ...physicsForceDiagramEditorialEntryMeta,
    component: PhysicsForceDiagramEditorial,
    defaultProps: physicsForceDiagramEditorialSampleProps,
    buildMdxSnippet: buildPhysicsForceDiagramEditorialMdx,
    buildJsxSnippet: buildPhysicsForceDiagramEditorialJsx,
  } satisfies SlideRegistryEntry<PhysicsForceDiagramEditorialProps>,
  {
    ...physicsForceDiagramKineticEntryMeta,
    component: PhysicsForceDiagramKinetic,
    defaultProps: physicsForceDiagramKineticSampleProps,
    buildMdxSnippet: buildPhysicsForceDiagramKineticMdx,
    buildJsxSnippet: buildPhysicsForceDiagramKineticJsx,
  } satisfies SlideRegistryEntry<PhysicsForceDiagramKineticProps>,
  {
    ...physicsForceDiagramBlueprintEntryMeta,
    component: PhysicsForceDiagramBlueprint,
    defaultProps: physicsForceDiagramBlueprintSampleProps,
    buildMdxSnippet: buildPhysicsForceDiagramBlueprintMdx,
    buildJsxSnippet: buildPhysicsForceDiagramBlueprintJsx,
  } satisfies SlideRegistryEntry<PhysicsForceDiagramBlueprintProps>,
];
