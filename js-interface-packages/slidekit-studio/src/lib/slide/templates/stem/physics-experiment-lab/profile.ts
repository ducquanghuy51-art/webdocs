import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { physicsExperimentLabSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'physics-experiment-lab'>;

export const buildSlidePhysicsExperimentLabMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlidePhysicsExperimentLabTemplate', props.title, { ...props });

export const buildSlidePhysicsExperimentLabJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlidePhysicsExperimentLabTemplate', 'PendulumLab', { ...props });

export const physicsExperimentLabProfile: TemplateProfile<'slide', 'physics-experiment-lab'> = {
  id: 'physics-experiment-lab',
  medium: 'slide',
  purposeVi: 'Người học đọc được số liệu đo, hình của thí nghiệm và rút ra kết luận.',
  rules: {
    steps: 2,
    firstStepVi: 'Dụng cụ, số liệu và hình.',
    lastStepVi: 'Thêm kết luận.',
    reducedMotion: 'all-steps',
  },
  fields: {
    conclusion: 'Điều rút ra từ số liệu.',
    apparatus: 'Dụng cụ và cách đo.',
    scatterPlot: 'Điểm đo để vẽ đồ thị và đường hồi quy.',
    dataTable: 'Bảng số liệu.',
    circuit: 'Sơ đồ mạch điện nối tiếp.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 30, max: 44 } },
    subtitle: { characters: { min: 0, ideal: 40, max: 60 } },
    apparatus: { characters: { min: 0, ideal: 60, max: 80 } },
    conclusion: { characters: { min: 10, ideal: 60, max: 80 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Hai hình đứng cạnh nhau; bảng dài thì thu cả phần thân, quá sức chứa thì tách slide.',
  },
  focalPoint: { field: 'conclusion', reasonVi: 'Kết luận là điều người học mang về; số liệu và hình là bằng chứng.' },
  layout: 'split',
  samples,
  docs: { mdx: buildSlidePhysicsExperimentLabMdx(samples.typical), jsx: buildSlidePhysicsExperimentLabJsx(samples.typical) },
};
