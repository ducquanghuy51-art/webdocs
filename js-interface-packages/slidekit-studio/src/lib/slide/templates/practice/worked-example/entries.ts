import type { SlideRegistryEntry } from '../../../../core/types';
import {
  WorkedExampleEditorial,
  workedExampleEditorialSampleProps,
  buildWorkedExampleEditorialMdx,
  buildWorkedExampleEditorialJsx,
  WorkedExampleKinetic,
  workedExampleKineticSampleProps,
  buildWorkedExampleKineticMdx,
  buildWorkedExampleKineticJsx,
  WorkedExampleBlueprint,
  workedExampleBlueprintSampleProps,
  buildWorkedExampleBlueprintMdx,
  buildWorkedExampleBlueprintJsx,
  type WorkedExampleEditorialProps,
  type WorkedExampleKineticProps,
  type WorkedExampleBlueprintProps,
} from './index';
import {
  workedExampleEditorialEntryMeta,
  workedExampleKineticEntryMeta,
  workedExampleBlueprintEntryMeta,
} from './meta';

export const workedExampleEntries: SlideRegistryEntry<any>[] = [
  {
    ...workedExampleEditorialEntryMeta,
    component: WorkedExampleEditorial,
    defaultProps: workedExampleEditorialSampleProps,
    buildMdxSnippet: buildWorkedExampleEditorialMdx,
    buildJsxSnippet: buildWorkedExampleEditorialJsx,
  } satisfies SlideRegistryEntry<WorkedExampleEditorialProps>,
  {
    ...workedExampleKineticEntryMeta,
    component: WorkedExampleKinetic,
    defaultProps: workedExampleKineticSampleProps,
    buildMdxSnippet: buildWorkedExampleKineticMdx,
    buildJsxSnippet: buildWorkedExampleKineticJsx,
  } satisfies SlideRegistryEntry<WorkedExampleKineticProps>,
  {
    ...workedExampleBlueprintEntryMeta,
    component: WorkedExampleBlueprint,
    defaultProps: workedExampleBlueprintSampleProps,
    buildMdxSnippet: buildWorkedExampleBlueprintMdx,
    buildJsxSnippet: buildWorkedExampleBlueprintJsx,
  } satisfies SlideRegistryEntry<WorkedExampleBlueprintProps>,
];
