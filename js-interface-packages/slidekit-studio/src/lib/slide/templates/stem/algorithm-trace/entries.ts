import type { SlideRegistryEntry } from '../../../../core/types';
import {
  AlgorithmTraceEditorial,
  algorithmTraceEditorialSampleProps,
  buildAlgorithmTraceEditorialMdx,
  buildAlgorithmTraceEditorialJsx,
  AlgorithmTraceKinetic,
  algorithmTraceKineticSampleProps,
  buildAlgorithmTraceKineticMdx,
  buildAlgorithmTraceKineticJsx,
  AlgorithmTraceBlueprint,
  algorithmTraceBlueprintSampleProps,
  buildAlgorithmTraceBlueprintMdx,
  buildAlgorithmTraceBlueprintJsx,
  type AlgorithmTraceEditorialProps,
  type AlgorithmTraceKineticProps,
  type AlgorithmTraceBlueprintProps,
} from './index';
import {
  algorithmTraceEditorialEntryMeta,
  algorithmTraceKineticEntryMeta,
  algorithmTraceBlueprintEntryMeta,
} from './meta';

export const algorithmTraceEntries: SlideRegistryEntry<any>[] = [
  {
    ...algorithmTraceEditorialEntryMeta,
    component: AlgorithmTraceEditorial,
    defaultProps: algorithmTraceEditorialSampleProps,
    buildMdxSnippet: buildAlgorithmTraceEditorialMdx,
    buildJsxSnippet: buildAlgorithmTraceEditorialJsx,
  } satisfies SlideRegistryEntry<AlgorithmTraceEditorialProps>,
  {
    ...algorithmTraceKineticEntryMeta,
    component: AlgorithmTraceKinetic,
    defaultProps: algorithmTraceKineticSampleProps,
    buildMdxSnippet: buildAlgorithmTraceKineticMdx,
    buildJsxSnippet: buildAlgorithmTraceKineticJsx,
  } satisfies SlideRegistryEntry<AlgorithmTraceKineticProps>,
  {
    ...algorithmTraceBlueprintEntryMeta,
    component: AlgorithmTraceBlueprint,
    defaultProps: algorithmTraceBlueprintSampleProps,
    buildMdxSnippet: buildAlgorithmTraceBlueprintMdx,
    buildJsxSnippet: buildAlgorithmTraceBlueprintJsx,
  } satisfies SlideRegistryEntry<AlgorithmTraceBlueprintProps>,
];
