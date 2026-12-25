import type { SlideRegistryEntry } from '../../../../core/types';
import {
  ProcessFrameworkEditorial,
  processFrameworkEditorialSampleProps,
  buildProcessFrameworkEditorialMdx,
  buildProcessFrameworkEditorialJsx,
  ProcessFrameworkKinetic,
  processFrameworkKineticSampleProps,
  buildProcessFrameworkKineticMdx,
  buildProcessFrameworkKineticJsx,
  ProcessFrameworkBlueprint,
  processFrameworkBlueprintSampleProps,
  buildProcessFrameworkBlueprintMdx,
  buildProcessFrameworkBlueprintJsx,
  type ProcessFrameworkEditorialProps,
  type ProcessFrameworkKineticProps,
  type ProcessFrameworkBlueprintProps,
} from './index';
import {
  processFrameworkEditorialEntryMeta,
  processFrameworkKineticEntryMeta,
  processFrameworkBlueprintEntryMeta,
} from './meta';

export const processFrameworkEntries: SlideRegistryEntry<any>[] = [
  {
    ...processFrameworkEditorialEntryMeta,
    component: ProcessFrameworkEditorial,
    defaultProps: processFrameworkEditorialSampleProps,
    buildMdxSnippet: buildProcessFrameworkEditorialMdx,
    buildJsxSnippet: buildProcessFrameworkEditorialJsx,
  } satisfies SlideRegistryEntry<ProcessFrameworkEditorialProps>,
  {
    ...processFrameworkKineticEntryMeta,
    component: ProcessFrameworkKinetic,
    defaultProps: processFrameworkKineticSampleProps,
    buildMdxSnippet: buildProcessFrameworkKineticMdx,
    buildJsxSnippet: buildProcessFrameworkKineticJsx,
  } satisfies SlideRegistryEntry<ProcessFrameworkKineticProps>,
  {
    ...processFrameworkBlueprintEntryMeta,
    component: ProcessFrameworkBlueprint,
    defaultProps: processFrameworkBlueprintSampleProps,
    buildMdxSnippet: buildProcessFrameworkBlueprintMdx,
    buildJsxSnippet: buildProcessFrameworkBlueprintJsx,
  } satisfies SlideRegistryEntry<ProcessFrameworkBlueprintProps>,
];
