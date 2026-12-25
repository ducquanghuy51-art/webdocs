import type { SlideRegistryEntry } from '../../../../core/types';
import {
  DataStoryChartEditorial,
  dataStoryChartEditorialSampleProps,
  buildDataStoryChartEditorialMdx,
  buildDataStoryChartEditorialJsx,
  DataStoryChartKinetic,
  dataStoryChartKineticSampleProps,
  buildDataStoryChartKineticMdx,
  buildDataStoryChartKineticJsx,
  DataStoryChartBlueprint,
  dataStoryChartBlueprintSampleProps,
  buildDataStoryChartBlueprintMdx,
  buildDataStoryChartBlueprintJsx,
  type DataStoryChartEditorialProps,
  type DataStoryChartKineticProps,
  type DataStoryChartBlueprintProps,
} from './index';
import {
  dataStoryChartEditorialEntryMeta,
  dataStoryChartKineticEntryMeta,
  dataStoryChartBlueprintEntryMeta,
} from './meta';

export const dataStoryChartEntries: SlideRegistryEntry<any>[] = [
  {
    ...dataStoryChartEditorialEntryMeta,
    component: DataStoryChartEditorial,
    defaultProps: dataStoryChartEditorialSampleProps,
    buildMdxSnippet: buildDataStoryChartEditorialMdx,
    buildJsxSnippet: buildDataStoryChartEditorialJsx,
  } satisfies SlideRegistryEntry<DataStoryChartEditorialProps>,
  {
    ...dataStoryChartKineticEntryMeta,
    component: DataStoryChartKinetic,
    defaultProps: dataStoryChartKineticSampleProps,
    buildMdxSnippet: buildDataStoryChartKineticMdx,
    buildJsxSnippet: buildDataStoryChartKineticJsx,
  } satisfies SlideRegistryEntry<DataStoryChartKineticProps>,
  {
    ...dataStoryChartBlueprintEntryMeta,
    component: DataStoryChartBlueprint,
    defaultProps: dataStoryChartBlueprintSampleProps,
    buildMdxSnippet: buildDataStoryChartBlueprintMdx,
    buildJsxSnippet: buildDataStoryChartBlueprintJsx,
  } satisfies SlideRegistryEntry<DataStoryChartBlueprintProps>,
];
