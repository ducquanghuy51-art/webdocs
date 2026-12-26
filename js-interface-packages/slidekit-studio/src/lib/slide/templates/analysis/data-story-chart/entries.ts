import type { SlideRegistryEntry } from '../../../../core/types';
import { DataStoryChartBlueprint, DataStoryChartEditorial, DataStoryChartKinetic } from './index';
import { dataStoryChartEntryMetas } from './meta';
import { buildSlideDataStoryChartJsx, buildSlideDataStoryChartMdx } from './profile';
import { dataStoryChartSamples } from './samples';

export const dataStoryChartEntries: SlideRegistryEntry<any>[] = [DataStoryChartEditorial, DataStoryChartKinetic, DataStoryChartBlueprint].map(
  (component, index) => ({
    ...dataStoryChartEntryMetas[index],
    component,
    defaultProps: dataStoryChartSamples.typical,
    buildMdxSnippet: buildSlideDataStoryChartMdx,
    buildJsxSnippet: buildSlideDataStoryChartJsx,
  }),
);
