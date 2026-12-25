import type { SlideRegistryEntry } from '../../../../core/types';
import {
  SystemArchitectureEditorial,
  systemArchitectureEditorialSampleProps,
  buildSystemArchitectureEditorialMdx,
  buildSystemArchitectureEditorialJsx,
  SystemArchitectureKinetic,
  systemArchitectureKineticSampleProps,
  buildSystemArchitectureKineticMdx,
  buildSystemArchitectureKineticJsx,
  SystemArchitectureBlueprint,
  systemArchitectureBlueprintSampleProps,
  buildSystemArchitectureBlueprintMdx,
  buildSystemArchitectureBlueprintJsx,
  type SystemArchitectureEditorialProps,
  type SystemArchitectureKineticProps,
  type SystemArchitectureBlueprintProps,
} from './index';
import {
  systemArchitectureEditorialEntryMeta,
  systemArchitectureKineticEntryMeta,
  systemArchitectureBlueprintEntryMeta,
} from './meta';

export const systemArchitectureEntries: SlideRegistryEntry<any>[] = [
  {
    ...systemArchitectureEditorialEntryMeta,
    component: SystemArchitectureEditorial,
    defaultProps: systemArchitectureEditorialSampleProps,
    buildMdxSnippet: buildSystemArchitectureEditorialMdx,
    buildJsxSnippet: buildSystemArchitectureEditorialJsx,
  } satisfies SlideRegistryEntry<SystemArchitectureEditorialProps>,
  {
    ...systemArchitectureKineticEntryMeta,
    component: SystemArchitectureKinetic,
    defaultProps: systemArchitectureKineticSampleProps,
    buildMdxSnippet: buildSystemArchitectureKineticMdx,
    buildJsxSnippet: buildSystemArchitectureKineticJsx,
  } satisfies SlideRegistryEntry<SystemArchitectureKineticProps>,
  {
    ...systemArchitectureBlueprintEntryMeta,
    component: SystemArchitectureBlueprint,
    defaultProps: systemArchitectureBlueprintSampleProps,
    buildMdxSnippet: buildSystemArchitectureBlueprintMdx,
    buildJsxSnippet: buildSystemArchitectureBlueprintJsx,
  } satisfies SlideRegistryEntry<SystemArchitectureBlueprintProps>,
];
