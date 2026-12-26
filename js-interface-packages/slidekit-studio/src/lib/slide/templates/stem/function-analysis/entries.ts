import type { SlideRegistryEntry } from '../../../../core/types';
import { FunctionAnalysisBlueprint, FunctionAnalysisEditorial, FunctionAnalysisKinetic } from './index';
import { functionAnalysisBlueprintEntryMeta, functionAnalysisEditorialEntryMeta, functionAnalysisKineticEntryMeta } from './meta';
import { buildSlideFunctionAnalysisJsx, buildSlideFunctionAnalysisMdx } from './profile';
import { functionAnalysisSamples } from './samples';

export const functionAnalysisEntries: SlideRegistryEntry<any>[] = [
  [functionAnalysisEditorialEntryMeta, FunctionAnalysisEditorial] as const,
  [functionAnalysisKineticEntryMeta, FunctionAnalysisKinetic] as const,
  [functionAnalysisBlueprintEntryMeta, FunctionAnalysisBlueprint] as const,
].map(([meta, component]) => ({
  ...meta,
  component,
  defaultProps: functionAnalysisSamples.typical,
  buildMdxSnippet: buildSlideFunctionAnalysisMdx,
  buildJsxSnippet: buildSlideFunctionAnalysisJsx,
}));
