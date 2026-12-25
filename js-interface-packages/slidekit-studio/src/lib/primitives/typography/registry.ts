import type {
  SlideAnnotatedEquationProps,
  SlideEquationDerivationProps,
  SlideMathBlockProps,
  SlideRichMathTextProps,
  SlideScientificNumberProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

/** Mã JSX/MDX của một khối: mỗi thuộc tính một dòng, giữ nguyên dấu gạch chéo của LaTeX. */
const snippet = (name: string, props: object) =>
  `<${name}\n${Object.entries(props)
    .map(([key, value]) => `  ${key}={${JSON.stringify(value)}}`)
    .join('\n')}\n/>`;

export const mathBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'math-block',
  componentName: 'SlideMathBlock',
  title: 'KaTeX Formula Block',
  category: 'core',
  origin: 'academic',
  supportsStepSync: false,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Hiển thị công thức LaTeX sắc nét bằng KaTeX (display & inline), đánh số phương trình và bắt lỗi an toàn.',
  tags: ['katex', 'math', 'latex', 'equation', 'core'],
  defaultProps: {
    latex: String.raw`\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad T(n) = T\!\left(\frac{n}{2}\right) + \mathcal{O}(1)`,
    displayMode: true,
    equationNumber: '(1.1)',
    title: 'Hệ thức truy hồi tìm kiếm nhị phân',
  } satisfies SlideMathBlockProps,
  datasetPresets: [
    {
      id: 'attention',
      label: 'Scaled Dot-Product Attention',
      props: {
        latex: String.raw`\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right)V`,
        equationNumber: '(3.1)',
        title: 'Cơ chế Attention trong Transformer',
      },
    },
    {
      id: 'bayes',
      label: 'Định lý Bayes',
      props: {
        latex: String.raw`P(\theta \mid \mathcal{D}) = \frac{P(\mathcal{D} \mid \theta)\,P(\theta)}{\int P(\mathcal{D} \mid \theta')\,P(\theta')\,d\theta'}`,
        equationNumber: '(2.4)',
        title: 'Phân phối hậu nghiệm Bayes',
      },
    },
  ],
  buildJsxSnippet: (props: SlideMathBlockProps) =>
    `<SlideMathBlock\n  latex={String.raw\`${props.latex}\`}\n  displayMode={${props.displayMode ?? true}}${
      props.equationNumber ? `\n  equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
    }${props.title ? `\n  title="${escapeJsxString(props.title)}"` : ''}\n/>`,
  buildMdxSnippet: (props: SlideMathBlockProps) =>
    `<SlideMathBlock latex={String.raw\`${props.latex}\`}${
      props.equationNumber ? ` equationNumber="${escapeJsxString(props.equationNumber)}"` : ''
    } />`,
};

export const richMathTextEntry: PrimitiveRegistryEntry<any> = {
  id: 'rich-math-text',
  componentName: 'SlideRichMathText',
  title: 'Rich Math Text',
  category: 'core',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Đoạn chữ xen công thức, chữ đậm và từ nhấn, cỡ chữ theo bậc của theme.',
  tags: ['text', 'katex', 'core'],
  defaultProps: {
    content:
      'Với **mọi** $a, b \\ge 0$ thì ==bất đẳng thức AM–GM== cho $$\\frac{a+b}{2} \\ge \\sqrt{ab}$$',
    textSize: 'body',
  } satisfies SlideRichMathTextProps,
  buildJsxSnippet: (props: SlideRichMathTextProps) => snippet('SlideRichMathText', props),
  buildMdxSnippet: (props: SlideRichMathTextProps) => snippet('SlideRichMathText', props),
};

export const scientificNumberEntry: PrimitiveRegistryEntry<any> = {
  id: 'scientific-number',
  componentName: 'SlideScientificNumber',
  title: 'Scientific Number',
  category: 'core',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Đại lượng khoa học có lũy thừa, sai số, khoảng hoặc đơn vị, dựng bằng KaTeX.',
  tags: ['number', 'unit', 'katex'],
  defaultProps: {
    title: 'Số Avogadro',
    value: 6.02214076e23,
    decimals: 3,
    unit: 'mol^{-1}',
    caption: 'Giá trị định nghĩa trong hệ SI từ năm 2019',
  } satisfies SlideScientificNumberProps,
  buildJsxSnippet: (props: SlideScientificNumberProps) => snippet('SlideScientificNumber', props),
  buildMdxSnippet: (props: SlideScientificNumberProps) => snippet('SlideScientificNumber', props),
};

export const annotatedEquationEntry: PrimitiveRegistryEntry<any> = {
  id: 'annotated-equation',
  componentName: 'SlideAnnotatedEquation',
  title: 'Annotated Equation',
  category: 'core',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Công thức tô màu từng ký hiệu và giải nghĩa bằng cùng màu ngay bên dưới.',
  tags: ['katex', 'annotation', 'physics'],
  defaultProps: {
    title: 'Định luật II Newton',
    latex: String.raw`F = m \cdot a`,
    annotations: [
      { symbolLatex: 'F', meaning: 'Hợp lực tác dụng lên vật', unit: 'N' },
      { symbolLatex: 'm', meaning: 'Khối lượng', unit: 'kg' },
      { symbolLatex: 'a', meaning: 'Gia tốc', unit: 'm/s²' },
    ],
    caption: 'Gia tốc cùng hướng với hợp lực',
  } satisfies SlideAnnotatedEquationProps,
  buildJsxSnippet: (props: SlideAnnotatedEquationProps) => snippet('SlideAnnotatedEquation', props),
  buildMdxSnippet: (props: SlideAnnotatedEquationProps) => snippet('SlideAnnotatedEquation', props),
};

export const equationDerivationEntry: PrimitiveRegistryEntry<any> = {
  id: 'equation-derivation',
  componentName: 'SlideEquationDerivation',
  title: 'Stepped Proof Derivation',
  category: 'core',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Chuỗi biến đổi thẳng dấu bằng, mỗi bước một dòng lý do, hiện theo bước của slide.',
  tags: ['katex', 'proof', 'derivation', 'step-sync'],
  defaultProps: {
    title: 'Giải hệ thức truy hồi tìm kiếm nhị phân',
    caption: 'Chứng minh 1.2',
    stepSync: true,
    steps: [
      { latex: String.raw`T(n) &= T(n/2) + c`, detail: 'Mỗi bước chia đôi không gian tìm kiếm' },
      { latex: String.raw`&= T(n/4) + 2c`, detail: 'Khai triển đệ quy lần thứ nhất' },
      { latex: String.raw`&= T(n/2^k) + kc`, detail: 'Sau k lần phân rã' },
      { latex: String.raw`T(n) &= T(1) + c\log_2 n`, detail: 'Dừng tại k = log₂ n', emphasis: true },
    ],
  } satisfies SlideEquationDerivationProps,
  buildJsxSnippet: (props: SlideEquationDerivationProps) => snippet('SlideEquationDerivation', props),
  buildMdxSnippet: (props: SlideEquationDerivationProps) => snippet('SlideEquationDerivation', props),
};
