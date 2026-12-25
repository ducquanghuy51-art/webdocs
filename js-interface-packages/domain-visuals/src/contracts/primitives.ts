/** Primitives: 18 khối lõi dùng ở cả ba studio và các khối đặc thù (guide-008, mục 8). */
import type { CSSProperties, ReactNode } from 'react';
import type { TextSizes, ThemeSource, Tone } from '@webdocs/scene-renderer/theme';
import type { ScientificNumberMode } from '../typography/index.js';
import { MEDIUM_PREFIX, type InterfaceMedium, type MediumPrefix } from './naming.js';

export interface PrimitiveBaseProps {
  readonly className?: string;
  readonly style?: CSSProperties;
}

/** Khối có tiêu đề và chú thích. */
export interface CaptionedPrimitiveProps extends PrimitiveBaseProps {
  readonly title?: string;
  readonly caption?: ReactNode;
}

/** Mục con dùng chung của các sơ đồ. */
export interface PrimitiveItem {
  readonly id?: string;
  /** Nhãn ngắn in cạnh mục: số thứ tự, mã, giai đoạn. */
  readonly badge?: string;
  readonly title: string;
  readonly detail?: string;
  readonly emphasis?: boolean;
}

export interface TreeItem extends PrimitiveItem {
  readonly id: string;
  readonly children?: readonly TreeItem[];
}

export interface PrimitivePoint {
  readonly x: number;
  readonly y: number;
}

export interface RichMathTextProps extends PrimitiveBaseProps {
  /** Chữ thường xen `$…$`, `$$…$$`, `**đậm**`, `==nổi bật==`. */
  readonly content: string;
  readonly align?: 'left' | 'center' | 'right';
}

export interface ScientificNumberProps extends CaptionedPrimitiveProps {
  readonly value: number;
  readonly mode?: ScientificNumberMode;
  readonly decimals?: number;
  readonly exponent?: number;
  readonly uncertainty?: number;
  readonly rangeEnd?: number;
  readonly unit?: string;
}

export interface EquationAnnotationItem {
  /** Đúng một ký hiệu có trong `latex` của khối, không phải cả công thức. */
  readonly symbolLatex: string;
  readonly meaning: string;
  readonly unit?: string;
  /** Màu chuỗi dữ liệu của ký hiệu, trùng màu đối tượng trong hình đi kèm. */
  readonly seriesIndex?: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface AnnotatedEquationProps extends CaptionedPrimitiveProps {
  readonly latex: string;
  readonly annotations: readonly EquationAnnotationItem[];
}

export interface EquationStepItem {
  /** Dùng `&=` để các bước thẳng dấu bằng. */
  readonly latex: string;
  readonly detail?: string;
  readonly emphasis?: boolean;
}

export interface EquationDerivationProps extends CaptionedPrimitiveProps {
  readonly steps: readonly EquationStepItem[];
}

export interface TimelineRailProps extends CaptionedPrimitiveProps {
  readonly items: readonly (PrimitiveItem & { readonly time: string })[];
  readonly orientation?: 'horizontal' | 'vertical';
}

export interface ProcessChevronFlowProps extends CaptionedPrimitiveProps {
  readonly steps: readonly PrimitiveItem[];
  readonly orientation?: 'horizontal' | 'vertical';
}

export interface CycleRadialDiagramProps extends CaptionedPrimitiveProps {
  readonly nodes: readonly PrimitiveItem[];
  readonly centerLabel?: string;
}

export interface HierarchyTreeGraphProps extends CaptionedPrimitiveProps {
  readonly root: TreeItem;
}

export interface MatrixQuadrant2x2Props extends CaptionedPrimitiveProps {
  /** Thứ tự: trên trái, trên phải, dưới trái, dưới phải. */
  readonly quadrants: readonly [PrimitiveItem, PrimitiveItem, PrimitiveItem, PrimitiveItem];
  readonly xAxisLabel?: string;
  readonly yAxisLabel?: string;
}

export type VennSet = PrimitiveItem & { readonly items?: readonly string[] };

export interface VennOverlapDiagramProps extends CaptionedPrimitiveProps {
  readonly sets: readonly [VennSet, VennSet] | readonly [VennSet, VennSet, VennSet];
  readonly intersectionLabel?: string;
}

/** `from` và `to` tính theo hệ tọa độ rộng `width`, cao `height`. */
export interface ConnectorAnnotationProps extends PrimitiveBaseProps {
  readonly from: PrimitivePoint;
  readonly to: PrimitivePoint;
  readonly title?: string;
  readonly width?: number;
  readonly height?: number;
  readonly tone?: Tone;
}

export interface CalloutProps extends PrimitiveBaseProps {
  readonly title?: ReactNode;
  /** Mặc định `neutral`. */
  readonly tone?: Tone;
  readonly children: ReactNode;
}

export interface QuoteBlockProps extends PrimitiveBaseProps {
  readonly quote: ReactNode;
  readonly author?: ReactNode;
  readonly source?: ReactNode;
}

export interface SectionHeaderProps extends PrimitiveBaseProps {
  readonly eyebrow?: ReactNode;
  readonly title: ReactNode;
  readonly subtitle?: ReactNode;
  readonly badge?: string;
  readonly align?: 'left' | 'center';
}

export interface BeforeAfterCompareProps extends CaptionedPrimitiveProps {
  readonly before: ReactNode;
  readonly after: ReactNode;
  readonly beforeLabel?: string;
  readonly afterLabel?: string;
}

export interface CodeBlockProps extends CaptionedPrimitiveProps {
  readonly code: string;
  readonly language?: string;
  /** Số dòng bắt đầu từ 1: danh sách số, hoặc chuỗi như "1,3-5". */
  readonly highlightLines?: readonly number[] | string;
  readonly showLineNumbers?: boolean;
}

export interface MediaFrameBaseProps extends CaptionedPrimitiveProps {
  readonly source?: string;
  /** Tỷ lệ theo cú pháp CSS, ví dụ "16 / 9". */
  readonly aspectRatio?: string;
  readonly fit?: 'contain' | 'cover' | 'fill';
}

/** Ảnh phải có mô tả thay thế; hoặc đặt nội dung tùy ý qua `children`. */
export type MediaFrameProps =
  | (MediaFrameBaseProps & { readonly src: string; readonly alt: string; readonly children?: undefined })
  | (MediaFrameBaseProps & { readonly children: ReactNode; readonly src?: undefined; readonly alt?: undefined });

export interface SurfaceCardProps extends PrimitiveBaseProps {
  readonly title?: string;
  readonly variant?: 'surface' | 'elevated' | 'outline';
  readonly tone?: Tone;
  readonly children: ReactNode;
}

export interface CorePrimitivePropsMap {
  readonly RichMathText: RichMathTextProps;
  readonly ScientificNumber: ScientificNumberProps;
  readonly AnnotatedEquation: AnnotatedEquationProps;
  readonly EquationDerivation: EquationDerivationProps;
  readonly TimelineRail: TimelineRailProps;
  readonly ProcessChevronFlow: ProcessChevronFlowProps;
  readonly CycleRadialDiagram: CycleRadialDiagramProps;
  readonly HierarchyTreeGraph: HierarchyTreeGraphProps;
  readonly MatrixQuadrant2x2: MatrixQuadrant2x2Props;
  readonly VennOverlapDiagram: VennOverlapDiagramProps;
  readonly ConnectorAnnotation: ConnectorAnnotationProps;
  readonly Callout: CalloutProps;
  readonly QuoteBlock: QuoteBlockProps;
  readonly SectionHeader: SectionHeaderProps;
  readonly BeforeAfterCompare: BeforeAfterCompareProps;
  readonly CodeBlock: CodeBlockProps;
  readonly MediaFrame: MediaFrameProps;
  readonly SurfaceCard: SurfaceCardProps;
}
export type CorePrimitiveName = keyof CorePrimitivePropsMap;

/** Nhóm lọc trong ba app; `native` dành cho khối đặc thù. */
export type PrimitiveGroupId = 'text' | 'diagram' | 'emphasis' | 'container' | 'native';

type PropNames<T> = T extends unknown ? keyof T : never;
type OwnPropName<N extends CorePrimitiveName> = Exclude<PropNames<CorePrimitivePropsMap[N]>, keyof PrimitiveBaseProps>;

export interface CorePrimitiveSpec<N extends CorePrimitiveName> {
  readonly group: Exclude<PrimitiveGroupId, 'native'>;
  readonly labelVi: string;
  /** Mọi thuộc tính chung ngoài `className` và `style`; `true` là bắt buộc. */
  readonly props: Readonly<Record<OwnPropName<N>, boolean>>;
}

const CAPTIONED = { title: false, caption: false } as const;

export const CORE_PRIMITIVES: { readonly [N in CorePrimitiveName]: CorePrimitiveSpec<N> } = {
  RichMathText: { group: 'text', labelVi: 'Văn bản kèm công thức', props: { content: true, align: false } },
  ScientificNumber: {
    group: 'text',
    labelVi: 'Số khoa học',
    props: {
      ...CAPTIONED,
      value: true,
      mode: false,
      decimals: false,
      exponent: false,
      uncertainty: false,
      rangeEnd: false,
      unit: false,
    },
  },
  AnnotatedEquation: {
    group: 'text',
    labelVi: 'Công thức có chú thích',
    props: { ...CAPTIONED, latex: true, annotations: true },
  },
  EquationDerivation: { group: 'text', labelVi: 'Biến đổi công thức', props: { ...CAPTIONED, steps: true } },
  TimelineRail: {
    group: 'diagram',
    labelVi: 'Dòng thời gian',
    props: { ...CAPTIONED, items: true, orientation: false },
  },
  ProcessChevronFlow: {
    group: 'diagram',
    labelVi: 'Quy trình nối tiếp',
    props: { ...CAPTIONED, steps: true, orientation: false },
  },
  CycleRadialDiagram: { group: 'diagram', labelVi: 'Chu trình', props: { ...CAPTIONED, nodes: true, centerLabel: false } },
  HierarchyTreeGraph: { group: 'diagram', labelVi: 'Cây phân cấp', props: { ...CAPTIONED, root: true } },
  MatrixQuadrant2x2: {
    group: 'diagram',
    labelVi: 'Ma trận 2×2',
    props: { ...CAPTIONED, quadrants: true, xAxisLabel: false, yAxisLabel: false },
  },
  VennOverlapDiagram: {
    group: 'diagram',
    labelVi: 'Biểu đồ Venn',
    props: { ...CAPTIONED, sets: true, intersectionLabel: false },
  },
  ConnectorAnnotation: {
    group: 'diagram',
    labelVi: 'Mũi tên chú thích',
    props: { from: true, to: true, title: false, width: false, height: false, tone: false },
  },
  Callout: { group: 'emphasis', labelVi: 'Hộp ghi chú', props: { title: false, tone: false, children: true } },
  QuoteBlock: { group: 'emphasis', labelVi: 'Trích dẫn', props: { quote: true, author: false, source: false } },
  SectionHeader: {
    group: 'emphasis',
    labelVi: 'Tiêu đề mục',
    props: { eyebrow: false, title: true, subtitle: false, badge: false, align: false },
  },
  BeforeAfterCompare: {
    group: 'emphasis',
    labelVi: 'So sánh trước và sau',
    props: { ...CAPTIONED, before: true, after: true, beforeLabel: false, afterLabel: false },
  },
  CodeBlock: {
    group: 'container',
    labelVi: 'Khối mã nguồn',
    props: { ...CAPTIONED, code: true, language: false, highlightLines: false, showLineNumbers: false },
  },
  MediaFrame: {
    group: 'container',
    labelVi: 'Khung ảnh và phim',
    // Bắt buộc một trong hai: `src` kèm `alt`, hoặc `children`.
    props: { ...CAPTIONED, src: false, alt: false, children: false, source: false, aspectRatio: false, fit: false },
  },
  SurfaceCard: {
    group: 'container',
    labelVi: 'Thẻ nội dung',
    props: { title: false, variant: false, tone: false, children: true },
  },
};

export const CORE_PRIMITIVE_NAMES = Object.keys(CORE_PRIMITIVES) as readonly CorePrimitiveName[];

/** Thuộc tính về nhịp mà mỗi studio thêm vào mọi khối lõi. */
export interface PrimitiveMediumPropsMap {
  readonly video: {
    readonly delayFrames?: number;
    readonly durationFrames?: number;
    readonly staggerFrames?: number;
    /** `false` để hình đứng yên ngay từ đầu. */
    readonly animate?: boolean;
  };
  readonly slide: {
    /** Hiện dần theo bước của slide. */
    readonly stepSync?: boolean;
    /** Ép bước đang xem khi đặt ngoài bộ slide. */
    readonly activeStep?: number;
    /** Hiện đủ mọi bước để in. */
    readonly printMode?: boolean;
    /** Nối chuyển cảnh giữa hai slide. */
    readonly morphId?: string;
  };
  readonly book: { readonly [name: string]: never };
}

export const PRIMITIVE_MEDIUM_PROPS = {
  video: ['delayFrames', 'durationFrames', 'staggerFrames', 'animate'],
  slide: ['stepSync', 'activeStep', 'printMode', 'morphId'],
  book: [],
} as const satisfies { readonly [M in InterfaceMedium]: readonly (keyof PrimitiveMediumPropsMap[M])[] };

/** Cỡ chữ và góc chọn theo bậc của theme, không nhập số tùy ý. */
export type TextSizeName = keyof TextSizes;
export type RadiusName = keyof ThemeSource['radius'];

interface SizedText {
  readonly textSize?: TextSizeName;
}

/** Hiệu ứng vật liệu và chuyển động của khối nền video. */
interface VideoSurfaceEffects {
  readonly intensity?: number;
  readonly quality?: 'fast' | 'balanced' | 'high';
  readonly rimLight?: boolean;
  readonly rimIntensity?: number;
  readonly frostNoiseOpacity?: number;
  readonly sheen?: boolean;
  readonly sheenMode?: 'loop' | 'impulse';
}

export type VideoEasing =
  | 'spring'
  | 'linear'
  | 'easeInOut'
  | 'easeOutCubic'
  | 'easeInCubic'
  | 'easeOutExpo'
  | 'editorialOut'
  | 'emphasizedDecelerate'
  | 'emphasizedAccelerate'
  | 'easeOutBack'
  | 'anticipate'
  | ((progress: number) => number);

/**
 * Thuộc tính đặc thù (mức C) của khối lõi ở từng studio: khả năng mà studio khác không cần.
 * Lý do của từng thuộc tính nằm ở `PRIMITIVE_NATIVE_PROPS`.
 */
export interface PrimitiveNativePropsMap {
  readonly video: {
    readonly RichMathText: SizedText & {
      readonly animation?: 'none' | 'fade' | 'mask-up';
      readonly lineHeight?: number;
    };
    readonly ScientificNumber: SizedText & {
      readonly from?: number;
      readonly uncertaintyFrom?: number;
      readonly easing?: VideoEasing;
    };
    readonly AnnotatedEquation: SizedText & {
      /** Thay `annotations` của lõi: thêm chỗ đặt và thời điểm hiện của từng chú thích. */
      readonly annotations: readonly (Omit<EquationAnnotationItem, 'symbolLatex'> & {
        /** Bỏ trống khi chú thích đặt theo `offsetPercent` mà không nối với ký hiệu nào. */
        readonly symbolLatex?: string;
        readonly offsetPercent?: number;
        readonly position?: 'top' | 'bottom';
        readonly delayFrames?: number;
      })[];
    };
    readonly EquationDerivation: SizedText;
    readonly CycleRadialDiagram: { readonly size?: number };
    readonly VennOverlapDiagram: { readonly width?: number; readonly height?: number };
    readonly Callout: { readonly variant?: 'accent-bar' | 'subtle' | 'outline'; readonly showIcon?: boolean };
    readonly SectionHeader: SizedText & { readonly showAccentRule?: boolean };
    readonly CodeBlock: SizedText;
    readonly SurfaceCard: VideoSurfaceEffects & {
      readonly material?: 'solid' | 'glass';
      readonly elevation?: 'flat' | 'sm' | 'md' | 'lg' | 'floating';
      readonly radius?: RadiusName;
      readonly padding?: number;
    };
  };
  readonly slide: {
    readonly RichMathText: SizedText & { readonly lineHeight?: number };
    readonly EquationDerivation: { readonly revealMode?: 'dim' | 'reveal'; readonly showStepIndex?: boolean };
    readonly CycleRadialDiagram: { readonly centerDetail?: string };
    readonly HierarchyTreeGraph: { readonly edgeStyle?: 'bezier' | 'orthogonal' };
    readonly MatrixQuadrant2x2: { readonly points?: readonly (PrimitiveItem & PrimitivePoint)[] };
    readonly VennOverlapDiagram: { readonly intersectionDetail?: string };
    readonly ConnectorAnnotation: {
      readonly shape?: 'straight' | 'curved' | 'elbow' | 'brace';
      readonly labelPosition?: 'start' | 'mid' | 'end';
      readonly arrowEnd?: boolean;
      readonly dotStart?: boolean;
      readonly step?: number;
      readonly children?: ReactNode;
    };
    readonly Callout: { readonly reference?: string };
    readonly QuoteBlock: { readonly align?: 'left' | 'center' };
    readonly BeforeAfterCompare: { readonly initialPosition?: number };
    readonly CodeBlock: {
      readonly stepHighlightMap?: Readonly<Record<number, readonly number[] | string>>;
      readonly startLine?: number;
      readonly dimInactiveLines?: boolean;
      readonly enableSpotlight?: boolean;
      readonly syntaxHighlight?: boolean;
      readonly headerClassName?: string;
      readonly highlightLineClassName?: string;
    };
    readonly MediaFrame: {
      readonly shape?: 'rounded' | 'arch' | 'diagonal' | 'circle' | 'chamfer';
      readonly zoom?: number;
    };
    readonly SurfaceCard: {
      readonly material?: 'solid' | 'glass';
      readonly sheen?: boolean;
      readonly meta?: string;
    };
  };
  readonly book: {
    readonly CycleRadialDiagram: { readonly size?: number };
    readonly VennOverlapDiagram: { readonly width?: number; readonly height?: number };
    readonly SectionHeader: { readonly showAccentRule?: boolean };
    readonly MediaFrame: { readonly eager?: boolean };
    readonly SurfaceCard: { readonly radius?: RadiusName; readonly padding?: number };
  };
}

type NativePropsOf<M extends InterfaceMedium, N extends CorePrimitiveName> = N extends keyof PrimitiveNativePropsMap[M]
  ? PrimitiveNativePropsMap[M][N]
  : unknown;
type OmitEach<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

const TEXT_SIZE = 'Chữ đặt tự do trong khung nên cần chọn bậc cỡ chữ của theme.';
const LIGHT = 'Ánh sáng trên mặt kính thay đổi theo khung hình.';
const FIGURE_SIZE = 'Hình có kích thước cố định theo chỗ đặt trong khung.';

/** Lý do của từng thuộc tính đặc thù; thiếu một dòng là lỗi biên dịch. */
export const PRIMITIVE_NATIVE_PROPS: {
  readonly [M in InterfaceMedium]: {
    readonly [N in keyof PrimitiveNativePropsMap[M]]: Readonly<Record<keyof PrimitiveNativePropsMap[M][N], string>>;
  };
} = {
  video: {
    RichMathText: {
      textSize: TEXT_SIZE,
      lineHeight: 'Lời đọc ngắn dài khác nhau, cần giãn dòng theo cảnh.',
      animation: 'Chữ vào theo khung hình.',
    },
    ScientificNumber: {
      textSize: TEXT_SIZE,
      from: 'Số chạy từ giá trị đầu tới giá trị cuối.',
      uncertaintyFrom: 'Sai số thu hẹp dần khi số chạy.',
      easing: 'Nhịp chạy của số.',
    },
    AnnotatedEquation: {
      textSize: TEXT_SIZE,
      annotations: 'Chú thích đặt đúng trên hoặc dưới ký hiệu và hiện theo lời đọc.',
    },
    EquationDerivation: { textSize: TEXT_SIZE },
    CycleRadialDiagram: { size: FIGURE_SIZE },
    VennOverlapDiagram: { width: FIGURE_SIZE, height: FIGURE_SIZE },
    Callout: {
      variant: 'Hộp ghi chú đè lên nhiều loại nền khác nhau trong cảnh.',
      showIcon: 'Biểu tượng giúp nhận ra loại ghi chú khi xem lướt.',
    },
    SectionHeader: { textSize: TEXT_SIZE, showAccentRule: 'Nét nhấn được vẽ dần cùng tiêu đề.' },
    CodeBlock: { textSize: TEXT_SIZE },
    SurfaceCard: {
      material: 'Thẻ kính nổi trên nền chuyển động.',
      elevation: 'Độ nổi tách thẻ khỏi các lớp phía sau.',
      radius: 'Thẻ to nhỏ khác nhau trong cùng cảnh.',
      padding: 'Thẻ to nhỏ khác nhau trong cùng cảnh.',
      intensity: LIGHT,
      quality: 'Chọn mức vẽ nhanh khi kết xuất video dài.',
      rimLight: LIGHT,
      rimIntensity: LIGHT,
      frostNoiseOpacity: 'Hạt trên mặt kính chống sọc màu khi nén.',
      sheen: LIGHT,
      sheenMode: LIGHT,
    },
  },
  slide: {
    RichMathText: { textSize: TEXT_SIZE, lineHeight: 'Khung slide cố định, cần giãn dòng cho vừa.' },
    EquationDerivation: {
      revealMode: 'Chọn làm mờ hay ẩn các bước chưa tới.',
      showStepIndex: 'Người nói gọi bước theo số.',
    },
    CycleRadialDiagram: { centerDetail: 'Tâm hình đủ rộng cho dòng thứ hai.' },
    HierarchyTreeGraph: { edgeStyle: 'Cây sâu cần đường vuông góc, cây nông hợp đường cong.' },
    MatrixQuadrant2x2: { points: 'Từng điểm hiện trên ma trận theo bước bấm.' },
    VennOverlapDiagram: { intersectionDetail: 'Phần giao được giải thích khi tới bước.' },
    ConnectorAnnotation: {
      shape: 'Nhiều đường nối trên một slide cần tránh nhau.',
      labelPosition: 'Như trên: nhãn dời chỗ để không đè.',
      arrowEnd: 'Ngoặc và gạch nối không có đầu mũi tên.',
      dotStart: 'Đánh dấu điểm gốc trên hình.',
      step: 'Đường nối hiện theo bước bấm.',
      children: 'Đường nối phủ lên hình bên dưới.',
    },
    Callout: { reference: 'Số hiệu để người nói gọi lại, ví dụ "ĐN 2.1".' },
    QuoteBlock: { align: 'Câu trích đứng một mình trên slide có thể căn giữa.' },
    BeforeAfterCompare: { initialPosition: 'Người trình bày kéo vạch so sánh từ vị trí cho trước.' },
    CodeBlock: {
      stepHighlightMap: 'Mỗi bước bấm làm nổi một nhóm dòng.',
      startLine: 'Trích một đoạn giữa tệp, giữ đúng số dòng.',
      dimInactiveLines: 'Hướng mắt vào dòng đang nói.',
      enableSpotlight: 'Dải sáng chạy theo dòng đang nói.',
      syntaxHighlight: 'Tắt tô màu khi chỉ cần nhìn dòng được nhấn.',
      headerClassName: 'Ghép khối mã liền với khung chứa của template.',
      highlightLineClassName: 'Ghép khối mã liền với khung chứa của template.',
    },
    MediaFrame: {
      shape: 'Ảnh trên slide thường được cắt theo khuôn trình bày.',
      zoom: 'Phóng nhẹ vào chi tiết cần nói.',
    },
    SurfaceCard: {
      material: 'Thẻ kính trên nền ảnh.',
      sheen: 'Ánh lướt khi thẻ xuất hiện.',
      meta: 'Mã ngắn ở góc thẻ để người nói gọi lại.',
    },
  },
  book: {
    CycleRadialDiagram: { size: FIGURE_SIZE },
    VennOverlapDiagram: { width: FIGURE_SIZE, height: FIGURE_SIZE },
    SectionHeader: { showAccentRule: 'Phân cấp tiêu đề khi in đen trắng.' },
    MediaFrame: { eager: 'Ảnh đầu trang tải ngay, ảnh dưới trang tải khi cuộn tới.' },
    SurfaceCard: {
      radius: 'Thẻ lồng nhau trong bài đọc cần góc nhỏ dần.',
      padding: 'Thẻ chứa bảng hoặc hình cần lề khác thẻ chữ.',
    },
  },
};

/** Tên mọi thuộc tính đặc thù của một khối ở một studio. */
export function nativePropNames(medium: InterfaceMedium, name: CorePrimitiveName): readonly string[] {
  const byName: Readonly<Partial<Record<CorePrimitiveName, object>>> = PRIMITIVE_NATIVE_PROPS[medium];
  return Object.keys(byName[name] ?? {});
}

/** Props công khai của một khối lõi, ví dụ `CorePrimitiveProps<'slide', 'Callout'>`. */
export type CorePrimitiveProps<M extends InterfaceMedium, N extends CorePrimitiveName> = OmitEach<
  CorePrimitivePropsMap[N],
  keyof NativePropsOf<M, N>
> &
  NativePropsOf<M, N> &
  (M extends 'book' ? unknown : PrimitiveMediumPropsMap[M]);

export function primitiveComponentName<N extends string>(medium: InterfaceMedium, name: N): `${MediumPrefix}${N}` {
  return `${MEDIUM_PREFIX[medium]}${name}`;
}

export interface NativePrimitiveSpec {
  /** Tên gốc, chưa có tiền tố studio. */
  readonly name: string;
  readonly labelVi: string;
  /** Vì sao khối này không thuộc lõi chung (PRI-4). */
  readonly reasonVi: string;
}

/** Khối đặc thù của từng studio. Thêm khối mới thì thêm một dòng, có lý do. */
export const NATIVE_PRIMITIVES: Readonly<Record<InterfaceMedium, readonly NativePrimitiveSpec[]>> = {
  video: [
    { name: 'TitleCard', labelVi: 'Màn tiêu đề', reasonVi: 'Cảnh mở đầu có pha vào, giữ, ra theo khung hình.' },
    { name: 'Heading', labelVi: 'Tiêu đề rời', reasonVi: 'Chữ lớn đặt tự do trong cảnh, vào theo khung hình.' },
    { name: 'Kicker', labelVi: 'Dòng dẫn rời', reasonVi: 'Dòng nhỏ đặt tự do trong cảnh, vào theo khung hình.' },
    { name: 'Body', labelVi: 'Đoạn chữ rời', reasonVi: 'Chữ thân đặt tự do trong cảnh, vào theo khung hình.' },
    { name: 'Caption', labelVi: 'Chú thích rời', reasonVi: 'Chú thích đặt tự do trong cảnh, vào theo khung hình.' },
    { name: 'KineticText', labelVi: 'Chữ chuyển động', reasonVi: 'Chữ vào theo từng khung hình, không theo bước.' },
    { name: 'AnimatedNumber', labelVi: 'Số chạy', reasonVi: 'Giá trị được nội suy theo khung hình.' },
    { name: 'KaraokeCaption', labelVi: 'Phụ đề karaoke', reasonVi: 'Tô chữ khớp thời điểm của lời đọc.' },
    { name: 'RotatingText', labelVi: 'Chữ luân phiên', reasonVi: 'Các từ thay nhau tại một chỗ theo thời gian.' },
    { name: 'TimecodeCounter', labelVi: 'Đồng hồ đếm', reasonVi: 'Đếm theo thời gian của video.' },
    { name: 'EquationSweep', labelVi: 'Quét công thức', reasonVi: 'Vệt sáng chạy qua công thức theo khung hình.' },
    { name: 'BulletRevealList', labelVi: 'Danh sách hiện dần', reasonVi: 'Các ý vào lệch nhau theo khung hình.' },
    { name: 'InlineEmphasisText', labelVi: 'Nhấn từ trong câu', reasonVi: 'Từ khóa được tô đúng lúc nhắc tới.' },
    { name: 'FloatingNotice', labelVi: 'Thông báo nổi', reasonVi: 'Tự hiện rồi tự mất trên lớp phủ video.' },
    { name: 'SpeechBubble', labelVi: 'Bong bóng thoại', reasonVi: 'Lời nhân vật trong cảnh kể chuyện.' },
    { name: 'TopicPillBar', labelVi: 'Dải chủ đề', reasonVi: 'Nhãn chủ đề giữ trên màn hình suốt cảnh.' },
    { name: 'LeaderCallout', labelVi: 'Đường dẫn chú thích', reasonVi: 'Đường dẫn được vẽ dần rồi mới hiện nhãn.' },
    { name: 'HighlighterSweep', labelVi: 'Nét bút dạ', reasonVi: 'Nét tô chạy theo khung hình.' },
    { name: 'SpotlightMask', labelVi: 'Tiêu điểm sáng', reasonVi: 'Vùng sáng di chuyển giữa nhiều mục tiêu theo thời gian.' },
    { name: 'PulseWave', labelVi: 'Sóng nhấn', reasonVi: 'Vòng sóng lan ra để gọi mắt nhìn.' },
    { name: 'MotionBlurTrail', labelVi: 'Vệt chuyển động', reasonVi: 'Bóng mờ của vật đang di chuyển.' },
    { name: 'CameraRig', labelVi: 'Máy quay', reasonVi: 'Phóng, lia theo mốc khung hình.' },
    { name: 'DepthParallaxStack', labelVi: 'Chiều sâu nhiều lớp', reasonVi: 'Các lớp trôi khác tốc độ khi máy quay di chuyển.' },
    { name: 'TiltCard3D', labelVi: 'Thẻ nghiêng 3D', reasonVi: 'Thẻ xoay trong không gian theo khung hình.' },
    { name: 'ShimmerSheen', labelVi: 'Ánh lướt', reasonVi: 'Ánh sáng lướt qua bề mặt theo khung hình.' },
    { name: 'CompositeBackdrop', labelVi: 'Nền phối sẵn', reasonVi: 'Ghép nhiều lớp nền động cho video.' },
    { name: 'BlueprintGridBackdrop', labelVi: 'Nền lưới', reasonVi: 'Lưới nền chuyển động.' },
    { name: 'DotGridBackdrop', labelVi: 'Nền chấm', reasonVi: 'Lưới chấm gợn sóng theo khung hình.' },
    { name: 'AuroraMeshBackdrop', labelVi: 'Nền dải sáng', reasonVi: 'Dải sáng trôi chậm phía sau nội dung.' },
    { name: 'ConstellationBackdrop', labelVi: 'Nền chòm điểm', reasonVi: 'Mạng điểm chuyển động.' },
    { name: 'ContourWaveBackdrop', labelVi: 'Nền đường đồng mức', reasonVi: 'Đường đồng mức biến đổi theo khung hình.' },
    { name: 'ParticleField', labelVi: 'Trường hạt', reasonVi: 'Hạt chuyển động tất định theo khung hình.' },
    { name: 'AtmosphericVignette', labelVi: 'Tối góc', reasonVi: 'Hướng mắt vào giữa khung hình quay.' },
    { name: 'FilmGrainOverlay', labelVi: 'Hạt phim', reasonVi: 'Chống sọc màu khi video bị nén.' },
  ],
  slide: [
    { name: 'StepItem', labelVi: 'Phần tử theo bước', reasonVi: 'Hiện nội dung theo lần bấm của người trình bày.' },
    { name: 'MotionBlock', labelVi: 'Khối chuyển động', reasonVi: 'Hiệu ứng vào, ra gắn với bước của slide.' },
    { name: 'KineticText', labelVi: 'Chữ chuyển động', reasonVi: 'Chữ vào theo bước, chạy bằng thời gian thực.' },
    { name: 'SvgPathDraw', labelVi: 'Vẽ nét', reasonVi: 'Nét vẽ hiện dần khi tới bước.' },
    { name: 'MotionPathTrack', labelVi: 'Chạy theo đường', reasonVi: 'Vật di chuyển theo đường khi tới bước.' },
    { name: 'FocusSpotlightLens', labelVi: 'Thấu kính tiêu điểm', reasonVi: 'Mỗi bước soi một vùng của hình.' },
    { name: 'SumiInkAnnotation', labelVi: 'Nét mực chú thích', reasonVi: 'Khoanh, gạch chân như viết tay khi trình bày.' },
    { name: 'MathBlock', labelVi: 'Công thức cỡ lớn', reasonVi: 'Công thức đứng một mình, nhìn từ cuối lớp, nối chuyển giữa hai slide.' },
    { name: 'LiveFormulaInspector', labelVi: 'Mổ xẻ công thức', reasonVi: 'Người trình bày rê vào từng ký hiệu để giải thích.' },
    { name: 'TheoremCard', labelVi: 'Thẻ định lý', reasonVi: 'Phát biểu và chứng minh lần lượt theo bước trên một slide.' },
    { name: 'SpecSheet', labelVi: 'Bảng thông số', reasonVi: 'Bảng tra nhanh, nhấn từng hàng theo bước.' },
    { name: 'MarginaliaLayout', labelVi: 'Ghi chú bên lề', reasonVi: 'Ghép từng đoạn với ghi chú lề trong khung slide cố định.' },
    { name: 'BentoShowcaseGrid', labelVi: 'Lưới giới thiệu', reasonVi: 'Bố cục ô có sẵn cho một slide 16:9.' },
    { name: 'ArchitectureNodeCanvas', labelVi: 'Sơ đồ kiến trúc', reasonVi: 'Luồng tín hiệu chạy qua các khối theo bước.' },
    { name: 'DiagramFrame', labelVi: 'Khung sơ đồ', reasonVi: 'Khung có lưới và số hình cho sơ đồ tự vẽ trên slide.' },
    { name: 'DeviceMockupFrame', labelVi: 'Khung thiết bị', reasonVi: 'Trình chiếu giao diện phần mềm trong khung máy.' },
    { name: 'FootnoteReferenceBar', labelVi: 'Dải nguồn', reasonVi: 'Nguồn trích dẫn cố định ở chân slide.' },
  ],
  book: [
    { name: 'FootnoteBar', labelVi: 'Chú thích cuối trang', reasonVi: 'Chú thích có số, bám theo trang in.' },
    { name: 'TopicPillBar', labelVi: 'Dải chủ đề', reasonVi: 'Từ khóa của mục, để tra cứu khi đọc.' },
    { name: 'AudioView', labelVi: 'Trình phát âm thanh', reasonVi: 'Người đọc tự nghe, có bản chữ thay thế khi in.' },
    { name: 'VideoView', labelVi: 'Khối video', reasonVi: 'Nhúng video vào bài đọc, bản in giữ phần tóm tắt.' },
    { name: 'VideoPlayer', labelVi: 'Trình phát video', reasonVi: 'Chỉ tải trình phát khi người đọc bấm mở.' },
    { name: 'SimulationView', labelVi: 'Mô phỏng tương tác', reasonVi: 'Người đọc tự thao tác trong khung cách ly.' },
  ],
};
