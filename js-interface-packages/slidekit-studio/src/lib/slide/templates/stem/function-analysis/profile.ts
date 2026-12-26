import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { functionAnalysisSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'function-analysis'>;

export const buildSlideFunctionAnalysisMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideFunctionAnalysisTemplate', props.title, { ...props });

export const buildSlideFunctionAnalysisJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideFunctionAnalysisTemplate', 'FunctionAnalysisSlide', { ...props });

export const functionAnalysisProfile: TemplateProfile<'slide', 'function-analysis'> = {
  id: 'function-analysis',
  medium: 'slide',
  purposeVi: 'Người học đọc được chiều biến thiên và cực trị của hàm số từ công thức, bảng biến thiên và đồ thị.',
  rules: {
    steps: ({ formulaParts, formulaTerms, plot, variationTable }) =>
      formulaParts && formulaTerms?.length ? 1 + formulaTerms.length : formulaParts && plot && !variationTable ? 2 : 1,
    firstStepVi: 'Công thức của hàm số và hình khảo sát.',
    lastStepVi: 'Đã giải thích từng số hạng của công thức.',
    reducedMotion: 'all-steps',
  },
  fields: {
    variationTable: 'Bảng biến thiên: mốc x, dấu đạo hàm, giá trị hàm số.',
    plot: 'Khung đồ thị, hàm mẫu và các điểm đánh dấu.',
    fastCalcExpression: 'Biểu thức để vẽ đồ thị trực tiếp.',
    equationNumber: 'Số hiệu công thức.',
    formulaParts: 'Công thức chia thành phần.',
    formulaTerms: 'Giải thích từng phần của công thức.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 36, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 70 } },
    equationNumber: { characters: { min: 3, ideal: 5, max: 5 } },
    formulaParts: { items: { min: 1, ideal: 3, max: 4 } },
    formulaTerms: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 1, ideal: 30, max: 40 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Hình vẽ lại theo bề rộng khung; nội dung cao hơn khung thì thu cả phần thân.',
  },
  focalPoint: { field: 'variationTable', reasonVi: 'Bảng biến thiên hoặc đồ thị là kết quả của cả phép khảo sát.' },
  layout: 'focus',
  samples,
  docs: { mdx: buildSlideFunctionAnalysisMdx(samples.typical), jsx: buildSlideFunctionAnalysisJsx(samples.typical) },
};
