import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { dataStoryChartSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'data-story-chart'>;

export const buildSlideDataStoryChartMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideDataStoryChartTemplate', props.title, { ...props });

export const buildSlideDataStoryChartJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideDataStoryChartTemplate', 'DataStoryChartSlide', { ...props });

export const dataStoryChartProfile: TemplateProfile<'slide', 'data-story-chart'> = {
  id: 'data-story-chart',
  medium: 'slide',
  purposeVi: 'Người học rút ra được một nhận định từ số liệu và kiểm được nó trên biểu đồ.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Biểu đồ, số liệu chính và nhận định.',
    lastStepVi: 'Biểu đồ, số liệu chính và nhận định.',
    reducedMotion: 'all-steps',
  },
  fields: {
    insight: 'Nhận định rút ra từ số liệu.',
    chart: 'Biểu đồ cột: categories, series, unit, baseline.',
    metrics: 'Một đến ba số liệu chính.',
    fastStatsValues: 'Dãy số để faststats tóm tắt.',
    fastStatsCsv: 'Dãy số dạng CSV.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 40, max: 60 } },
    subtitle: { characters: { min: 10, ideal: 56, max: 64 } },
    insight: { characters: { min: 20, ideal: 120, max: 130 } },
    fastStatsValues: { items: { min: 2, ideal: 12, max: 24 } },
    metrics: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 1, ideal: 24, max: 28 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'insight', reasonVi: 'Nhận định là khối duy nhất có vạch nhấn.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideDataStoryChartMdx(samples.typical),
    jsx: buildSlideDataStoryChartJsx(samples.typical),
  },
};
