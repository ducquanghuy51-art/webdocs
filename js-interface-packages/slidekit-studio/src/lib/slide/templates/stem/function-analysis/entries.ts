import type { SlideRegistryEntry } from '../../../../core/types';
import {
  FunctionAnalysisEditorial,
  functionAnalysisEditorialSampleProps,
  buildFunctionAnalysisEditorialMdx,
  buildFunctionAnalysisEditorialJsx,
  FunctionAnalysisKinetic,
  functionAnalysisKineticSampleProps,
  buildFunctionAnalysisKineticMdx,
  buildFunctionAnalysisKineticJsx,
  FunctionAnalysisBlueprint,
  functionAnalysisBlueprintSampleProps,
  buildFunctionAnalysisBlueprintMdx,
  buildFunctionAnalysisBlueprintJsx,
  type FunctionAnalysisEditorialProps,
  type FunctionAnalysisKineticProps,
  type FunctionAnalysisBlueprintProps,
} from './index';
import {
  functionAnalysisEditorialEntryMeta,
  functionAnalysisKineticEntryMeta,
  functionAnalysisBlueprintEntryMeta,
} from './meta';

export const functionAnalysisEntries: SlideRegistryEntry<any>[] = [
  {
    ...functionAnalysisEditorialEntryMeta,
    component: FunctionAnalysisEditorial,
    defaultProps: functionAnalysisEditorialSampleProps,
    buildMdxSnippet: buildFunctionAnalysisEditorialMdx,
    buildJsxSnippet: buildFunctionAnalysisEditorialJsx,
  } satisfies SlideRegistryEntry<FunctionAnalysisEditorialProps>,
  {
    ...functionAnalysisKineticEntryMeta,
    component: FunctionAnalysisKinetic,
    defaultProps: functionAnalysisKineticSampleProps,
    buildMdxSnippet: buildFunctionAnalysisKineticMdx,
    buildJsxSnippet: buildFunctionAnalysisKineticJsx,
  } satisfies SlideRegistryEntry<FunctionAnalysisKineticProps>,
  {
    ...functionAnalysisBlueprintEntryMeta,
    component: FunctionAnalysisBlueprint,
    defaultProps: functionAnalysisBlueprintSampleProps,
    buildMdxSnippet: buildFunctionAnalysisBlueprintMdx,
    buildJsxSnippet: buildFunctionAnalysisBlueprintJsx,
  } satisfies SlideRegistryEntry<FunctionAnalysisBlueprintProps>,
];
