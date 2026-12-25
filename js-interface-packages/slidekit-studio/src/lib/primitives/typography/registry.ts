import type { EquationDerivationProps, MathBlockProps } from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import katex from 'katex';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const mathBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'math-block',
  componentName: 'MathBlock',
  title: 'KaTeX Formula Block',
  category: 'core',
  origin: 'academic',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: false,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Hiển thị công thức LaTeX sắc nét bằng KaTeX (display & inline), đánh số phương trình và bắt lỗi an toàn.',
  tags: ['katex', 'math', 'latex', 'equation', 'core'],
  defaultProps: {
    formula: String.raw`\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad T(n) = T\!\left(\frac{n}{2}\right) + \mathcal{O}(1)`,
    displayMode: true,
    equationNumber: '(1.1)',
    label: 'Hệ thức truy hồi tìm kiếm nhị phân',
    surface: 'editorial',
  } satisfies MathBlockProps,
  datasetPresets: [
    {
      id: 'attention',
      label: 'Scaled Dot-Product Attention',
      props: {
        formula: String.raw`\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right)V`,
        equationNumber: '(3.1)',
        label: 'Cơ chế Attention trong Transformer',
      },
    },
    {
      id: 'bayes',
      label: 'Định lý Bayes',
      props: {
        formula: String.raw`P(\theta \mid \mathcal{D}) = \frac{P(\mathcal{D} \mid \theta)\,P(\theta)}{\int P(\mathcal{D} \mid \theta')\,P(\theta')\,d\theta'}`,
        equationNumber: '(2.4)',
        label: 'Phân phối hậu nghiệm Bayes',
      },
    },
  ],
  buildJsxSnippet: (props: MathBlockProps) =>
    `<MathBlock\n  formula={String.raw\`${props.formula}\`}\n  displayMode={${props.displayMode ?? true}}${
      props.equationNumber ? `\n  equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
    }${props.label ? `\n  label="${escapeJsxString(props.label)}"` : ''}${
      props.surface && props.surface !== 'inherit' ? `\n  surface="${props.surface}"` : ''
    }\n/>`,
  buildMdxSnippet: (props: MathBlockProps) =>
    `<MathBlock formula={String.raw\`${props.formula}\`}${
      props.equationNumber ? ` equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
    }${props.surface && props.surface !== 'inherit' ? ` surface="${props.surface}"` : ''} />`,
};

export const equationDerivationEntry: PrimitiveRegistryEntry<any> = {
  id: 'equation-derivation',
  componentName: 'EquationDerivation',
  title: 'Stepped Proof Derivation',
  category: 'core',
  origin: 'academic',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Chuỗi biến đổi toán học căn thẳng trục dấu quan hệ, kèm cột giải thích từng bước đồng bộ StepContext.',
  tags: ['katex', 'proof', 'derivation', 'align', 'step-sync'],
  defaultProps: {
    title: 'Giải hệ thức truy hồi Tìm kiếm Nhị phân',
    subtitle: 'Proof 1.2',
    surface: 'editorial',
    stepSync: true,
    steps: [
      {
        lhs: String.raw`T(n)`,
        operator: '=',
        rhs: String.raw`T(n/2) + c`,
        reason: 'Chia đôi không gian tìm kiếm ở mỗi bước lặp',
      },
      {
        lhs: '',
        operator: '=',
        rhs: String.raw`T(n/4) + 2c`,
        reason: 'Khai triển đệ quy lần thứ nhất',
      },
      {
        lhs: '',
        operator: '=',
        rhs: String.raw`T(n / 2^k) + k \cdot c`,
        reason: 'Quy nạp sau k bước phân rã liên tiếp',
      },
      {
        lhs: String.raw`T(n)`,
        operator: '=',
        rhs: String.raw`T(1) + c \log_2 n = \mathcal{O}(\log n)`,
        reason: 'Điều kiện dừng tại k = log₂(n)',
        highlight: true,
      },
    ],
  } satisfies EquationDerivationProps,
  buildJsxSnippet: (props: EquationDerivationProps) =>
    `<EquationDerivation\n  title="${escapeJsxString(props.title ?? 'Chứng minh từng bước')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  stepSync={${props.stepSync ?? true}}\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
  buildMdxSnippet: (props: EquationDerivationProps) =>
    `<EquationDerivation\n  title="${escapeJsxString(props.title ?? 'Chứng minh từng bước')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
};
