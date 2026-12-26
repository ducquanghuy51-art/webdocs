import type { SlideRegistryEntry } from '../../../../core/types';
import { AlgorithmTraceBlueprint, AlgorithmTraceEditorial, AlgorithmTraceKinetic } from './index';
import { algorithmTraceBlueprintEntryMeta, algorithmTraceEditorialEntryMeta, algorithmTraceKineticEntryMeta } from './meta';
import { buildSlideAlgorithmTraceJsx, buildSlideAlgorithmTraceMdx } from './profile';
import { algorithmTraceSamples } from './samples';

export const algorithmTraceEntries: SlideRegistryEntry<any>[] = [
  [algorithmTraceEditorialEntryMeta, AlgorithmTraceEditorial] as const,
  [algorithmTraceKineticEntryMeta, AlgorithmTraceKinetic] as const,
  [algorithmTraceBlueprintEntryMeta, AlgorithmTraceBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: algorithmTraceSamples.typical,
  buildMdxSnippet: buildSlideAlgorithmTraceMdx,
  buildJsxSnippet: buildSlideAlgorithmTraceJsx,
}));
