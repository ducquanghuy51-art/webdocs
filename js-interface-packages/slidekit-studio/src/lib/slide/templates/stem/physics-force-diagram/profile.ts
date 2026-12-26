import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { physicsForceDiagramSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'physics-force-diagram'>;

export const buildSlidePhysicsForceDiagramMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlidePhysicsForceDiagramTemplate', props.title, { ...props });

export const buildSlidePhysicsForceDiagramJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlidePhysicsForceDiagramTemplate', 'InclinedPlaneForces', { ...props });

export const physicsForceDiagramProfile: TemplateProfile<'slide', 'physics-force-diagram'> = {
  id: 'physics-force-diagram',
  medium: 'slide',
  purposeVi: 'Người học nhận ra từng lực tác dụng lên vật, hướng và độ lớn của nó.',
  rules: {
    steps: ({ steps }) => 1 + (steps?.length ? 1 : 0),
    firstStepVi: 'Sơ đồ lực và các đại lượng.',
    lastStepVi: 'Thêm các bước giải.',
    reducedMotion: 'all-steps',
  },
  fields: {
    quantities: 'Đại lượng đã cho và cần tìm.',
    forceDiagram: 'Tên vật, góc mặt nghiêng và các vectơ lực. Bỏ vectors thì tính lực, gia tốc theo góc (μ = 0,20; g = 9,8 m/s²).',
    figureCaption: 'Chú thích dưới hình.',
    steps: 'Các bước giải.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 36, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 70 } },
    quantities: { items: { min: 1, ideal: 4, max: 6 }, characters: { min: 2, ideal: 16, max: 30 } },
    steps: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 0, ideal: 24, max: 48 } },
    figureCaption: { characters: { min: 0, ideal: 40, max: 48 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Hình vẽ lại theo bề rộng cột; nhiều đại lượng thì thu khoảng cách.',
  },
  focalPoint: { field: 'forceDiagram', reasonVi: 'Sơ đồ lực là nội dung chính; danh sách chỉ chú giải cho hình.' },
  layout: 'split',
  samples,
  docs: { mdx: buildSlidePhysicsForceDiagramMdx(samples.typical), jsx: buildSlidePhysicsForceDiagramJsx(samples.typical) },
};
