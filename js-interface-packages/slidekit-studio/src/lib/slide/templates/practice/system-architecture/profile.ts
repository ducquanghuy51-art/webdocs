import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { systemArchitectureSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'system-architecture'>;

export const buildSlideSystemArchitectureMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideSystemArchitectureTemplate', props.title, { ...props });

export const buildSlideSystemArchitectureJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideSystemArchitectureTemplate', 'SystemArchitectureSlide', { ...props });

export const systemArchitectureProfile: TemplateProfile<'slide', 'system-architecture'> = {
  id: 'system-architecture',
  medium: 'slide',
  purposeVi: 'Người học thấy hệ thống chia tầng và dữ liệu đi qua các tầng thế nào.',
  rules: {
    steps: ({ layers }) => layers.length + 1,
    firstStepVi: 'Khung các tầng.',
    lastStepVi: 'Mọi tầng và đường nối.',
    reducedMotion: 'all-steps',
  },
  fields: {
    layers: 'Tên các tầng từ đầu đến cuối; có thể thêm detail, metric.',
    nodes: 'Khối của sơ đồ: id, layer (từ 0), title.',
    edges: 'Đường nối giữa hai id.',
    specs: 'Thông số: label, value, unit.',
    terminalEntries: 'Dòng lệnh và kết quả.',
  },
  capacity: {
    title: { characters: { min: 19, ideal: 29, max: 29 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 48 } },
    layers: { items: { min: 2, ideal: 4, max: 5 }, characters: { min: 9, ideal: 10, max: 10 } },
    nodes: { items: { min: 0, ideal: 5, max: 7 }, characters: { min: 0, ideal: 12, max: 13 } },
    edges: { items: { min: 0, ideal: 4, max: 6 }, characters: { min: 0, ideal: 4, max: 5 } },
    specs: { items: { min: 0, ideal: 2, max: 3 }, characters: { min: 0, ideal: 12, max: 23 } },
    terminalEntries: { items: { min: 1, ideal: 2, max: 2 }, characters: { min: 0, ideal: 25, max: 41 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Sơ đồ nhiều khối thì tách theo nhóm; tên khối ngắn để đọc được.' },
  focalPoint: { field: 'layers', reasonVi: 'Cột hoặc dải tầng là khung đọc của cả slide.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideSystemArchitectureMdx(samples.typical),
    jsx: buildSlideSystemArchitectureJsx(samples.typical),
  },
};
