import type {
  CalloutBoxProps,
  FootnoteReferenceBarProps,
  QuotePullBlockProps,
  StepItemProps,
  SumiInkAnnotationProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const stepItemEntry: PrimitiveRegistryEntry<any> = {
  id: 'step-item',
  componentName: 'StepItem',
  title: 'Step Choreography Wrapper',
  category: 'core',
  origin: 'both',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Khối đồng bộ xuất hiện theo StepContext, hỗ trợ cả 4 chế độ cơ bản và toàn bộ 42 hiệu ứng Animation Engine v2.',
  tags: ['step', 'build-order', 'animation', 'core'],
  defaultProps: {
    order: 1,
    mode: 'highlight',
    children: 'Bước 01 — Thiết lập bất biến vòng lặp',
  } satisfies StepItemProps,
  buildJsxSnippet: (props: StepItemProps) =>
    `<StepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  {/* Nội dung xuất hiện theo bước */}\n</StepItem>`,
  buildMdxSnippet: (props: StepItemProps) =>
    `<StepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  Nội dung bước ${props.order}\n</StepItem>`,
};

export const calloutBoxEntry: PrimitiveRegistryEntry<any> = {
  id: 'callout-box',
  componentName: 'CalloutBox',
  title: 'Editorial Callout Block',
  category: 'media',
  origin: 'academic',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Hộp nhấn ngữ nghĩa (Definition, Intuition, Warning, Insight, Note) chuẩn sách Thụy Sĩ với thanh tiêu đề hairline, không dùng border-l-4.',
  tags: ['callout', 'definition', 'intuition', 'warning', 'editorial'],
  defaultProps: {
    kind: 'definition',
    title: 'Bất biến Vòng lặp (Loop Invariant)',
    reference: 'Định nghĩa 2.1',
    surface: 'editorial',
    children:
      'Một vị từ logic P(i) được gọi là bất biến nếu P(0) đúng trước vòng lặp và P(k) ⇒ P(k+1) bảo toàn sau mỗi bước lặp.',
  } satisfies CalloutBoxProps,
  buildJsxSnippet: (props: CalloutBoxProps) =>
    `<CalloutBox\n  kind="${props.kind ?? 'insight'}"\n  title="${escapeJsxString(
      props.title ?? 'Điểm mấu chốt',
    )}"\n  surface="${props.surface ?? 'editorial'}"\n>\n  ${escapeJsxString(String(props.children ?? ''))}\n</CalloutBox>`,
  buildMdxSnippet: (props: CalloutBoxProps) =>
    `<CalloutBox kind="${props.kind ?? 'insight'}" title="${escapeJsxString(
      props.title ?? 'Điểm mấu chốt',
    )}">\n  Nội dung nhấn mạnh\n</CalloutBox>`,
};

export const quotePullBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'quote-pull-block',
  componentName: 'QuotePullBlock',
  title: 'Typographic Pull Quote',
  category: 'media',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khối trích dẫn tạp chí biên tập với dấu ngoặc kép điêu khắc, nhịp chữ serif/display thoáng đãng và dòng ghi nguồn căn chuẩn.',
  tags: ['quote', 'typography', 'editorial', 'keynote'],
  defaultProps: {
    quote:
      'Sự rõ ràng về mặt thị giác không đến từ việc thêm nhiều chi tiết, mà từ việc giữ lại đúng cấu trúc giúp người nghe hiểu ngay lập tức.',
    author: 'Edward R. Tufte',
    source: 'The Visual Display of Quantitative Information',
    align: 'left',
    surface: 'editorial',
  } satisfies QuotePullBlockProps,
  buildJsxSnippet: (props: QuotePullBlockProps) =>
    `<QuotePullBlock\n  quote="${escapeJsxString(props.quote)}"\n  author="${escapeJsxString(
      props.author,
    )}"\n  source="${escapeJsxString(props.source ?? '')}"\n  surface="${props.surface ?? 'editorial'}"\n/>`,
  buildMdxSnippet: (props: QuotePullBlockProps) =>
    `<QuotePullBlock quote="${escapeJsxString(props.quote)}" author="${escapeJsxString(
      props.author,
    )}" />`,
};

export const footnoteReferenceBarEntry: PrimitiveRegistryEntry<any> = {
  id: 'footnote-reference-bar',
  componentName: 'FootnoteReferenceBar',
  title: 'Academic Citation Footer',
  category: 'media',
  origin: 'academic',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Dải chú thích học thuật neo đáy slide 1280×720 với đường kẻ hairline, chỉ số [1], [2] tabular-nums và nhãn học phần bên phải.',
  tags: ['footnote', 'citation', 'footer', 'academic', 'references'],
  defaultProps: {
    surface: 'editorial',
    sectionTag: 'CS204 · Slide 12',
    references: [
      { id: 'f1', text: 'Cormen et al., Introduction to Algorithms, 4th Ed. (MIT Press, 2022).' },
      { id: 'f2', text: 'Reingold & Tilford, Tidier Drawings of Trees, IEEE TSE (1981).' },
    ],
  } satisfies FootnoteReferenceBarProps,
  buildJsxSnippet: (props: FootnoteReferenceBarProps) =>
    `<FootnoteReferenceBar\n  sectionTag="${escapeJsxString(props.sectionTag ?? '')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  references={${JSON.stringify(props.references, null, 2)}}\n/>`,
  buildMdxSnippet: (props: FootnoteReferenceBarProps) =>
    `<FootnoteReferenceBar references={${JSON.stringify(props.references)}} />`,
};

export const sumiInkAnnotationEntry: PrimitiveRegistryEntry<any> = {
  id: 'sumi-ink-annotation',
  componentName: 'SumiInkAnnotation',
  title: 'Sumi-e Ink Emphasis',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Nét bút mực hữu cơ (gạch chân sóng, khoanh tròn, móc ngoặc, tô nền) tự vẽ bằng SvgPathDraw để nhấn mạnh từ khóa trong dòng chữ.',
  tags: ['sumi-e', 'ink', 'calligraphy', 'emphasis', 'svg', 'signature'],
  defaultProps: {
    variant: 'underline',
    surface: 'editorial',
    children: 'đại lượng bất biến',
  } satisfies SumiInkAnnotationProps,
  buildJsxSnippet: (props: SumiInkAnnotationProps) =>
    `<SumiInkAnnotation variant="${props.variant ?? 'underline'}" surface="${
      props.surface ?? 'editorial'
    }">\n  ${escapeJsxString(String(props.children ?? 'từ khóa trọng tâm'))}\n</SumiInkAnnotation>`,
  buildMdxSnippet: (props: SumiInkAnnotationProps) =>
    `<SumiInkAnnotation variant="${props.variant ?? 'underline'}">${escapeJsxString(
      String(props.children ?? 'từ khóa trọng tâm'),
    )}</SumiInkAnnotation>`,
};
