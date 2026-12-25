import type {
  ArchitectureNodeCanvasProps,
  BentoShowcaseGridProps,
  LiveFormulaInspectorProps,
  MarginaliaLayoutProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import katex from 'katex';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const marginaliaLayoutEntry: PrimitiveRegistryEntry<any> = {
  id: 'marginalia-layout',
  componentName: 'MarginaliaLayout',
  title: 'Tufte Marginalia Layout',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['editorial', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Bố cục bất đối xứng 68% / 32% cảm hứng Edward Tufte căn thẳng hàng chú giải lề và công thức bổ trợ ngay ngang đoạn văn chính.',
  tags: ['tufte', 'marginalia', 'editorial', 'notes', 'signature'],
  defaultProps: {
    title: 'Nguyên tắc Tối đa hóa Tỷ lệ Dữ liệu–Mực',
    marginHeader: 'Chú giải lề',
    surface: 'editorial',
    stepSync: true,
    rows: [
      {
        id: 'm1',
        marker: '1',
        body: 'Mọi nét vẽ không trực tiếp truyền tải biến thiên định lượng đều tạo nhiễu nhận thức.',
        latex: String.raw`\text{Data-Ink Ratio} = \frac{\text{Data Ink}}{\text{Total Ink}}`,
        noteTitle: 'Tufte (1983)',
        note: 'Lược bỏ khung hộp thừa giúp tăng tốc độ đọc biểu đồ lên 38%.',
      },
      {
        id: 'm2',
        marker: '2',
        body: 'Đặt nhãn chú giải sát cạnh dữ liệu thay vì ép người xem đảo mắt sang hộp legend xa.',
        noteTitle: 'Tiệm cận thị giác',
        note: 'Áp dụng nhất quán trên toàn bộ bộ Data Primitives P2.',
      },
    ],
  } satisfies MarginaliaLayoutProps,
  buildJsxSnippet: (props: MarginaliaLayoutProps) =>
    `<MarginaliaLayout\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n  rows={${JSON.stringify(props.rows, null, 2)}}\n/>`,
  buildMdxSnippet: (props: MarginaliaLayoutProps) =>
    `<MarginaliaLayout title="${escapeJsxString(props.title ?? '')}" rows={${JSON.stringify(
      props.rows,
    )}} />`,
};

export const bentoShowcaseGridEntry: PrimitiveRegistryEntry<any> = {
  id: 'bento-showcase-grid',
  componentName: 'BentoShowcaseGrid',
  title: 'Keynote Bento Showcase',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Lưới Bento bất đối xứng chuẩn hóa cho khung 1280×720 (hero-left, top-banner, four-quad, asymmetric-5) với tỷ lệ bo góc và số liệu tabular đồng nhất.',
  tags: ['bento', 'grid', 'keynote', 'kinetic', 'showcase', 'signature'],
  defaultProps: {
    preset: 'hero-left',
    surface: 'kinetic',
    stepSync: true,
    items: [
      {
        id: 'b1',
        eyebrow: 'Kiến trúc lõi',
        title: 'Động cơ Slide 1280×720 Thuần Vector',
        metric: '36',
        subtitle: 'Primitives đồng bộ 3 bề mặt',
        accent: true,
      },
      {
        id: 'b2',
        eyebrow: 'Hiệu năng',
        title: 'Chuyển động 60 fps',
        metric: '0.8 ms',
        subtitle: 'Độ trễ khung hình trung bình',
      },
      {
        id: 'b3',
        eyebrow: 'Xuất bản',
        title: 'Sẵn sàng Next.js & PDF',
        metric: '100%',
        subtitle: 'An toàn Print Mode (?print=1)',
      },
    ],
  } satisfies BentoShowcaseGridProps,
  buildJsxSnippet: (props: BentoShowcaseGridProps) =>
    `<BentoShowcaseGrid\n  preset="${props.preset ?? 'hero-left'}"\n  surface="${
      props.surface ?? 'kinetic'
    }"\n  items={${JSON.stringify(props.items, null, 2)}}\n/>`,
  buildMdxSnippet: (props: BentoShowcaseGridProps) =>
    `<BentoShowcaseGrid preset="${props.preset ?? 'hero-left'}" items={${JSON.stringify(
      props.items,
    )}} />`,
};

export const architectureNodeCanvasEntry: PrimitiveRegistryEntry<any> = {
  id: 'architecture-node-canvas',
  componentName: 'ArchitectureNodeCanvas',
  title: 'Precision System DAG Canvas',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['blueprint', 'kinetic', 'editorial'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Sơ đồ kiến trúc phân lớp (Client → Edge → Compute → Storage) với đường bus Manhattan vuông góc vẽ bằng SvgPathDraw, nhãn giao thức và xung tín hiệu động.',
  tags: ['architecture', 'dag', 'system', 'blueprint', 'manhattan', 'signature'],
  defaultProps: {
    title: 'Kiến trúc Xử lý Suy luận Phân tán',
    subtitle: 'Tự động định tuyến bus vuông góc & xung tín hiệu thời gian thực',
    layerLabels: ['Client', 'Edge', 'Compute', 'Storage'],
    surface: 'blueprint',
    stepSync: true,
    nodes: [
      { id: 'web', label: 'Slide Studio', subtitle: 'React 19', layer: 0 },
      { id: 'edge', label: 'API Gateway', subtitle: 'TLS 1.3', layer: 1, accent: true },
      { id: 'worker', label: 'MDX Compiler', subtitle: 'AST Worker', layer: 2 },
      { id: 'gpu', label: 'Vector Engine', subtitle: 'SVG / KaTeX', layer: 2, accent: true },
      { id: 'store', label: 'Deck Registry', subtitle: 'Immutable', layer: 3 },
    ],
    edges: [
      { id: 'e1', from: 'web', to: 'edge', label: 'HTTPS/3' },
      { id: 'e2', from: 'edge', to: 'worker', label: 'gRPC' },
      { id: 'e3', from: 'edge', to: 'gpu', label: 'Stream' },
      { id: 'e4', from: 'worker', to: 'store', label: 'JSON', dashed: true },
      { id: 'e5', from: 'gpu', to: 'store', label: 'Cache' },
    ],
  } satisfies ArchitectureNodeCanvasProps,
  buildJsxSnippet: (props: ArchitectureNodeCanvasProps) =>
    `<ArchitectureNodeCanvas\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
      props.surface ?? 'blueprint'
    }"\n  nodes={${JSON.stringify(props.nodes, null, 2)}}\n  edges={${JSON.stringify(
      props.edges,
      null,
      2,
    )}}\n/>`,
  buildMdxSnippet: (props: ArchitectureNodeCanvasProps) =>
    `<ArchitectureNodeCanvas title="${escapeJsxString(props.title ?? '')}" nodes={${JSON.stringify(
      props.nodes,
    )}} edges={${JSON.stringify(props.edges)}} />`,
};

export const liveFormulaInspectorEntry: PrimitiveRegistryEntry<any> = {
  id: 'live-formula-inspector',
  componentName: 'LiveFormulaInspector',
  title: 'Interactive Formula Dissector',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Trình mổ xẻ công thức KaTeX chuẩn sư phạm 3Blue1Brown: di chuột, bấm hoặc chuyển StepContext để phát sáng từng biến toán học cùng thẻ giải nghĩa trực giác.',
  tags: ['math', 'formula', 'katex', '3b1b', 'interactive', 'pedagogy', 'signature'],
  defaultProps: {
    title: 'Cơ chế Scaled Dot-Product Attention',
    equationTag: 'Vaswani et al., Eq. (1)',
    surface: 'editorial',
    stepSync: true,
    parts: [
      { latex: String.raw`\text{Attention}(Q,K,V) = ` },
      { latex: String.raw`\operatorname{softmax}`, termId: 'softmax' },
      { latex: String.raw`\big(` },
      { latex: String.raw`Q K^{\top}`, termId: 'qk' },
      { latex: String.raw`\,/\,` },
      { latex: String.raw`\sqrt{d_k}`, termId: 'scale' },
      { latex: String.raw`\big)` },
      { latex: String.raw`V`, termId: 'value' },
    ],
    terms: [
      {
        id: 'qk',
        symbolLatex: String.raw`Q K^{\top}`,
        label: 'Độ tương đồng cặp',
        description: 'Tích vô hướng đo mức độ liên kết ngữ nghĩa giữa mỗi truy vấn và khóa.',
      },
      {
        id: 'scale',
        symbolLatex: String.raw`\sqrt{d_k}`,
        label: 'Hệ số ổn định phương sai',
        description: 'Chia căn bậc hai chiều vector tránh bão hòa gradient khi dₖ lớn.',
      },
      {
        id: 'softmax',
        symbolLatex: String.raw`\operatorname{softmax}`,
        label: 'Phân phối trọng số chú ý',
        description: 'Chuẩn hóa điểm tương đồng thành xác suất dương có tổng bằng 1.',
      },
      {
        id: 'value',
        symbolLatex: String.raw`V`,
        label: 'Tổng hợp ngữ cảnh',
        description: 'Trộn có trọng số các vector giá trị để tạo biểu diễn đầu ra giàu ngữ cảnh.',
      },
    ],
  } satisfies LiveFormulaInspectorProps,
  buildJsxSnippet: (props: LiveFormulaInspectorProps) =>
    `<LiveFormulaInspector\n  title="${escapeJsxString(props.title ?? '')}"\n  equationTag="${escapeJsxString(
      props.equationTag ?? '',
    )}"\n  surface="${props.surface ?? 'editorial'}"\n  parts={${JSON.stringify(
      props.parts,
      null,
      2,
    )}}\n  terms={${JSON.stringify(props.terms, null, 2)}}\n  stepSync\n/>`,
  buildMdxSnippet: (props: LiveFormulaInspectorProps) =>
    `<LiveFormulaInspector title="${escapeJsxString(props.title ?? '')}" parts={${JSON.stringify(
      props.parts,
    )}} terms={${JSON.stringify(props.terms)}} />`,
};
