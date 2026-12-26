import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { algorithmTraceSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'algorithm-trace'>;

export const buildSlideAlgorithmTraceMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideAlgorithmTraceTemplate', props.title, { ...props });

export const buildSlideAlgorithmTraceJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideAlgorithmTraceTemplate', 'BinarySearchTrace', { ...props });

export const algorithmTraceProfile: TemplateProfile<'slide', 'algorithm-trace'> = {
  id: 'algorithm-trace',
  medium: 'slide',
  purposeVi: 'Người học chạy tay được thuật toán và thấy biến nào đổi ở mỗi bước.',
  rules: {
    steps: ({ frames }) => Math.max(1, frames?.length ?? 1),
    firstStepVi: 'Mã và trạng thái ở bước đầu.',
    lastStepVi: 'Trạng thái ở bước kết thúc.',
    reducedMotion: 'all-steps',
  },
  fields: {
    traceTable: 'Bảng vết: tên cột và giá trị từng bước.',
    frames: 'Trạng thái mảng ở từng bước.',
    code: 'Mã nguồn đang chạy.',
    language: 'Ngôn ngữ của mã.',
    filename: 'Tên tệp hiện trên khung mã.',
    targetLabel: 'Giá trị đang tìm.',
    timeComplexity: 'Độ phức tạp thời gian.',
    spaceComplexity: 'Độ phức tạp bộ nhớ.',
    fastGraphDemo: 'Chạy ví dụ Dijkstra có sẵn.',
    fastGraphSource: 'Đỉnh nguồn của Dijkstra.',
    fastGraphTarget: 'Đỉnh đích của Dijkstra.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 36, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 70 } },
    frames: { items: { min: 1, ideal: 3, max: 3 }, characters: { min: 1, ideal: 60, max: 120 } },
    code: { lines: { min: 1, ideal: 8, max: 13 } },
    timeComplexity: { characters: { min: 1, ideal: 8, max: 18 } },
    spaceComplexity: { characters: { min: 1, ideal: 4, max: 4 } },
    targetLabel: { characters: { min: 1, ideal: 10, max: 20 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Mã và trạng thái đứng hai cột; nội dung cao hơn khung thì thu cả phần thân.',
  },
  focalPoint: { field: 'frames', reasonVi: 'Trạng thái đổi theo bước là thứ người học theo dõi.' },
  layout: 'split',
  samples,
  docs: { mdx: buildSlideAlgorithmTraceMdx(samples.typical), jsx: buildSlideAlgorithmTraceJsx(samples.typical) },
};
