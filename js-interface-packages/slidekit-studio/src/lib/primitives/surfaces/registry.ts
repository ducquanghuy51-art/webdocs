import type {
  BlueprintSpecSheetProps,
  DiagramFrameProps,
  EditorialTheoremCardProps,
  LiquidGlassPanelProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const diagramFrameEntry: PrimitiveRegistryEntry<any> = {
  id: 'diagram-frame',
  componentName: 'DiagramFrame',
  title: 'Figure & Diagram Canvas',
  category: 'core',
  origin: 'academic',
  recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
  supportsStepSync: false,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Khung khóa tỷ lệ cho đồ thị SVG/Canvas không xô lệch bố cục 1280×720, tùy chọn lưới tọa độ và chú thích hình học.',
  tags: ['diagram', 'svg', 'figure', 'grid', 'aspect-ratio'],
  defaultProps: {
    aspectRatio: '16/9',
    figureNumber: 'Fig. 1.2',
    caption: 'Chiếu trực giao véc-tơ trên mặt phẳng chuẩn hóa',
    source: 'Scale 1:1',
    showGrid: true,
    surface: 'blueprint',
    children: null,
  } satisfies DiagramFrameProps,
  buildJsxSnippet: (props: DiagramFrameProps) =>
    `<DiagramFrame\n  aspectRatio="${String(props.aspectRatio ?? '16/9')}"\n  figureNumber="${escapeJsxString(
      props.figureNumber ?? 'Fig. 1.1',
    )}"\n  caption="${escapeJsxString(props.caption ?? '')}"${
      props.showGrid ? '\n  showGrid' : ''
    }${props.surface && props.surface !== 'inherit' ? `\n  surface="${props.surface}"` : ''}\n>\n  {/* SVG hoặc Canvas minh họa */}\n</DiagramFrame>`,
  buildMdxSnippet: (props: DiagramFrameProps) =>
    `<DiagramFrame aspectRatio="${String(props.aspectRatio ?? '16/9')}" figureNumber="${escapeJsxString(
      props.figureNumber ?? 'Fig. 1.1',
    )}" caption="${escapeJsxString(props.caption ?? '')}"${props.showGrid ? ' showGrid' : ''}>\n  {/* SVG */}\n</DiagramFrame>`,
};

export const editorialTheoremCardEntry: PrimitiveRegistryEntry<any> = {
  id: 'editorial-theorem-card',
  componentName: 'EditorialTheoremCard',
  title: 'Knuth Theorem & Proof Plate',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Thẻ định lý & chứng minh chuẩn xuất bản Toán học với đường kẻ đôi mảnh, chữ serif nghiêng, KaTeX, bước chứng minh theo StepContext và dấu Q.E.D. □.',
  tags: ['theorem', 'proof', 'knuth', 'editorial', 'qed', 'signature'],
  defaultProps: {
    kind: 'Định lý',
    number: '3.2',
    title: 'Bất biến Vòng lặp',
    statement:
      'Nếu vị từ P(k) thỏa mãn ở trạng thái khởi tạo và bảo toàn sau mỗi bước chuyển, thì P(n) luôn đúng tại điều kiện dừng.',
    formula: String.raw`P(0) \land \forall k \ge 0,\; (P(k) \implies P(k+1)) \implies P(n)`,
    proofSteps: [
      'Khởi tạo: tại k = 0, mảng con A[0..0] gồm 1 phần tử nên đã được sắp xếp.',
      'Duy trì: chèn A[k] vào đúng vị trí bảo toàn thứ tự toàn phần trên A[0..k].',
      'Kết thúc: vòng lặp dừng ở k = n kéo theo toàn bộ A[0..n−1] có thứ tự tăng dần.',
    ],
    stepSync: true,
    showQed: true,
    surface: 'editorial',
  } satisfies EditorialTheoremCardProps,
  buildJsxSnippet: (props: EditorialTheoremCardProps) =>
    `<EditorialTheoremCard\n  kind="${escapeJsxString(props.kind ?? 'Định lý')}"\n  number="${escapeJsxString(
      props.number ?? '3.2',
    )}"\n  title="${escapeJsxString(props.title ?? '')}"\n  statement="${escapeJsxString(
      String(props.statement ?? ''),
    )}"\n  formula={String.raw\`${props.formula ?? ''}\`}\n  proofSteps={${JSON.stringify(
      props.proofSteps ?? [],
      null,
      2,
    )}}\n  stepSync\n/>`,
  buildMdxSnippet: (props: EditorialTheoremCardProps) =>
    `<EditorialTheoremCard kind="${escapeJsxString(props.kind ?? 'Định lý')}" number="${escapeJsxString(
      props.number ?? '3.2',
    )}" title="${escapeJsxString(props.title ?? '')}" statement="${escapeJsxString(
      String(props.statement ?? ''),
    )}" />`,
};

export const liquidGlassPanelEntry: PrimitiveRegistryEntry<any> = {
  id: 'liquid-glass-panel',
  componentName: 'LiquidGlassPanel',
  title: 'Apple Liquid Glass Panel',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Tấm kính mờ đa lớp lấy cảm hứng Apple VisionOS với viền phản quang trên 1px, chiều sâu quang học dịu mắt và hiệu ứng quét ánh sáng tiết chế.',
  tags: ['glass', 'liquid-glass', 'visionos', 'kinetic', 'signature'],
  defaultProps: {
    title: 'Optical Inference Core',
    meta: 'FP8 · 60 fps',
    shimmer: true,
    depth: 'elevated',
    surface: 'kinetic',
    children: 'Kiến trúc bề mặt kính phản quang đa tầng tối ưu cho nền Obsidian Kinetic.',
  } satisfies LiquidGlassPanelProps,
  buildJsxSnippet: (props: LiquidGlassPanelProps) =>
    `<LiquidGlassPanel\n  title="${escapeJsxString(props.title ?? '')}"\n  meta="${escapeJsxString(
      props.meta ?? '',
    )}"\n  surface="${props.surface ?? 'kinetic'}"\n>\n  {/* Nội dung nổi bật */}\n</LiquidGlassPanel>`,
  buildMdxSnippet: (props: LiquidGlassPanelProps) =>
    `<LiquidGlassPanel title="${escapeJsxString(props.title ?? '')}" meta="${escapeJsxString(
      props.meta ?? '',
    )}">\n  Nội dung kính quang học\n</LiquidGlassPanel>`,
};

export const blueprintSpecSheetEntry: PrimitiveRegistryEntry<any> = {
  id: 'blueprint-spec-sheet',
  componentName: 'BlueprintSpecSheet',
  title: 'CAD Engineering Spec Plate',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Tấm thông số kỹ thuật chuẩn bản vẽ CAD với 4 dấu chữ thập định vị góc, thanh kích thước ↔, bảng dung sai tabular-nums và Title Block kiến trúc.',
  tags: ['blueprint', 'cad', 'spec', 'engineering', 'table', 'signature'],
  defaultProps: {
    title: 'SlideStage Optical Engine Specification',
    drawingCode: 'SK-CAD-04',
    revision: 'REV 2.4',
    dimensionLabel: '1280 × 720 px · 16:9',
    surface: 'blueprint',
    stepSync: true,
    rows: [
      { id: 's1', code: 'A1', parameter: 'Khung tọa độ chuẩn', value: '1280 × 720', tolerance: '±0 px', highlight: true },
      { id: 's2', code: 'A2', parameter: 'Độ tương phản WCAG', value: '≥ 7.2 : 1', tolerance: 'AAA / AA' },
      { id: 's3', code: 'B1', parameter: 'Thời gian phản hồi Step', value: '180', unit: 'ms', tolerance: 'Spring 260/28' },
      { id: 's4', code: 'B2', parameter: 'Độ phụ thuộc ngoài', value: '0', unit: 'chart libs', tolerance: 'Thuần SVG' },
    ],
  } satisfies BlueprintSpecSheetProps,
  buildJsxSnippet: (props: BlueprintSpecSheetProps) =>
    `<BlueprintSpecSheet\n  title="${escapeJsxString(props.title)}"\n  drawingCode="${escapeJsxString(
      props.drawingCode ?? 'SK-CAD-04',
    )}"\n  rows={${JSON.stringify(props.rows, null, 2)}}\n/>`,
  buildMdxSnippet: (props: BlueprintSpecSheetProps) =>
    `<BlueprintSpecSheet title="${escapeJsxString(props.title)}" rows={${JSON.stringify(
      props.rows,
    )}} />`,
};
