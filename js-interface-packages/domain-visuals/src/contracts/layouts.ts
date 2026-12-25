/** Năm nhóm layout và tên vùng nội dung (guide-008, mục 7). Mã vẽ vẫn riêng ở mỗi studio. */
import type { CSSProperties, ReactNode } from 'react';
import type { SpacingStep, Tone } from '@webdocs/scene-renderer/theme';
import type { InterfaceMedium } from './naming.js';

export interface LayoutBaseProps {
  /** Khoảng cách giữa các vùng, lấy từ thang chung. */
  readonly gap?: SpacingStep;
  readonly style?: CSSProperties;
  readonly className?: string;
}

export interface ShellLayoutProps extends LayoutBaseProps {
  readonly header?: ReactNode;
  readonly children: ReactNode;
  readonly footer?: ReactNode;
}

export interface SplitLayoutProps extends LayoutBaseProps {
  readonly primary: ReactNode;
  readonly secondary: ReactNode;
  /** Phần chia của `primary` và `secondary`, ví dụ `[3, 2]`. */
  readonly ratio?: readonly [number, number];
}

export interface GridLayoutItem {
  readonly id: string;
  readonly eyebrow?: ReactNode;
  readonly title?: ReactNode;
  readonly badge?: ReactNode;
  readonly content: ReactNode;
  readonly footer?: ReactNode;
  readonly colSpan?: number;
  readonly rowSpan?: number;
}

export interface GridLayoutProps extends LayoutBaseProps {
  readonly items: readonly GridLayoutItem[];
  readonly columns?: number;
}

/** Một phương án trong phép đối chiếu. */
export interface ComparisonSide {
  readonly title?: ReactNode;
  readonly subtitle?: ReactNode;
  readonly badge?: ReactNode;
  readonly tone?: Tone;
  readonly content: ReactNode;
  readonly summary?: ReactNode;
}

export interface ComparisonLayoutProps extends LayoutBaseProps {
  readonly left: ComparisonSide;
  readonly right: ComparisonSide;
  /** Phương án thứ ba trở đi, đặt sau `right`. */
  readonly others?: readonly ComparisonSide[];
  readonly verdict?: ReactNode;
}

export interface FocusLayoutProps extends LayoutBaseProps {
  readonly focus: ReactNode;
  readonly aside?: ReactNode;
}

export interface LayoutPropsMap {
  readonly shell: ShellLayoutProps;
  readonly split: SplitLayoutProps;
  readonly grid: GridLayoutProps;
  readonly comparison: ComparisonLayoutProps;
  readonly focus: FocusLayoutProps;
}
export type LayoutGroupId = keyof LayoutPropsMap;

type RegionOf<G extends LayoutGroupId> = Exclude<keyof LayoutPropsMap[G], keyof LayoutBaseProps>;

export interface LayoutGroupSpec<G extends LayoutGroupId> {
  readonly labelVi: string;
  readonly roleVi: string;
  /** Vùng nội dung và tham số chia chỗ, đúng tên ở ba studio. */
  readonly regions: Readonly<Record<RegionOf<G>, string>>;
}

export const LAYOUT_GROUPS: { readonly [G in LayoutGroupId]: LayoutGroupSpec<G> } = {
  shell: {
    labelVi: 'Khung ngoài',
    roleVi: 'Khung ngoài và lề an toàn',
    regions: { header: 'Phần đầu', children: 'Nội dung', footer: 'Phần chân' },
  },
  split: {
    labelVi: 'Hai vùng',
    roleVi: 'Hai vùng cạnh nhau',
    regions: { primary: 'Vùng chính', secondary: 'Vùng phụ', ratio: 'Tỷ lệ hai vùng' },
  },
  grid: {
    labelVi: 'Lưới',
    roleVi: 'Lưới nhiều ô',
    regions: { items: 'Các ô', columns: 'Số cột' },
  },
  comparison: {
    labelVi: 'Đối chiếu',
    roleVi: 'Đặt hai phương án cạnh nhau và kết luận',
    regions: { left: 'Bên trái', right: 'Bên phải', others: 'Phương án khác', verdict: 'Kết luận' },
  },
  focus: {
    labelVi: 'Tiêu điểm',
    roleVi: 'Một tâm điểm, phần còn lại lùi lại',
    regions: { focus: 'Tâm điểm', aside: 'Phần bên' },
  },
};

export const LAYOUT_GROUP_IDS = Object.keys(LAYOUT_GROUPS) as readonly LayoutGroupId[];

/** Tên component hiện có của mỗi nhóm ở từng studio. */
export const LAYOUT_COMPONENTS = {
  video: {
    shell: 'VideoFrame',
    split: 'SplitFrame',
    grid: 'BentoGridFrame',
    comparison: 'ComparisonFrame',
    focus: 'FocusInsetFrame',
  },
  slide: {
    shell: 'SlideLayoutShell',
    split: 'SplitSlideLayout',
    grid: 'GridSlideLayout',
    comparison: 'ComparisonSlideLayout',
    focus: 'FocusSlideLayout',
  },
  book: {
    shell: 'BookSectionShell',
    split: 'SplitBlockLayout',
    grid: 'GridBlockLayout',
    comparison: 'ComparisonBlockLayout',
    focus: 'FocusBlockLayout',
  },
} as const satisfies Readonly<Record<InterfaceMedium, Readonly<Record<LayoutGroupId, string>>>>;

/**
 * Tham số đặc thù (mức C) của layout ở từng studio, kèm lý do. Kiểu nằm ở component của studio;
 * tham số ngoài bảng này và ngoài `LayoutPropsMap` là sai hợp đồng.
 */
export const LAYOUT_NATIVE_PROPS: Readonly<
  Record<InterfaceMedium, Readonly<Partial<Record<LayoutGroupId, Readonly<Record<string, string>>>>>>
> = {
  video: {
    shell: {
      backdropPreset: 'Nền chuyển động phía sau cả cảnh.',
      backdropQuietCenter: 'Làm dịu nền ở giữa để chữ dễ đọc.',
      contentAlign: 'Nội dung ngắn dài khác nhau trong khung cố định.',
      step: 'Người xem không tua được nên cần biết đang ở bước nào.',
      slideNumber: 'Như `step`: số thứ tự cảnh.',
      totalSlides: 'Như `step`: tổng số cảnh.',
      showProgressBar: 'Báo thời lượng còn lại của cảnh.',
      density: 'Cảnh nhiều nội dung cần thu khoảng cách.',
      padding: 'Lề khác nhau theo khổ dọc và ngang.',
      respectSafeArea: 'Tránh vùng bị giao diện mạng xã hội che.',
      delayFrames: 'Phần đầu vào theo khung hình.',
      durationFrames: 'Phần đầu vào theo khung hình.',
      animate: 'Tắt chuyển động vào.',
    },
    split: {
      header: 'Cảnh dùng thẳng layout này, không có khung ngoài.',
      footer: 'Cảnh dùng thẳng layout này, không có khung ngoài.',
      portraitRatio: 'Khổ dọc xếp chồng và cần tỷ lệ khác.',
      direction: 'Ép hướng xếp khi đổi khổ.',
      swapOnPortrait: 'Khổ dọc đưa hình lên trên chữ.',
      divider: 'Vạch ngăn được vẽ dần.',
      paneSurface: 'Tách vùng khỏi nền chuyển động.',
      verticalAlign: 'Hai vùng cao thấp khác nhau trong khung cố định.',
      primaryAlign: 'Như `verticalAlign`, cho riêng vùng chính.',
      secondaryAlign: 'Như `verticalAlign`, cho riêng vùng phụ.',
      density: 'Cảnh nhiều nội dung cần thu khoảng cách.',
      padding: 'Lề khác nhau theo khổ dọc và ngang.',
      respectSafeArea: 'Tránh vùng bị giao diện mạng xã hội che.',
      delayFrames: 'Hai vùng vào theo khung hình.',
      durationFrames: 'Hai vùng vào theo khung hình.',
      staggerFrames: 'Hai vùng vào lệch nhau.',
      animate: 'Tắt chuyển động vào.',
    },
    grid: {
      header: 'Cảnh dùng thẳng layout này, không có khung ngoài.',
      portraitColumns: 'Khổ dọc cần số cột khác.',
      itemSurface: 'Tách ô khỏi nền chuyển động; đặt chung hoặc riêng từng ô.',
      maxStaggerWindowFrames: 'Lưới nhiều ô vẫn hiện xong đúng lúc.',
      density: 'Cảnh nhiều nội dung cần thu khoảng cách.',
      padding: 'Lề khác nhau theo khổ dọc và ngang.',
      respectSafeArea: 'Tránh vùng bị giao diện mạng xã hội che.',
      delayFrames: 'Các ô vào theo khung hình.',
      durationFrames: 'Các ô vào theo khung hình.',
      staggerFrames: 'Các ô vào lệch nhau.',
      animate: 'Tắt chuyển động vào.',
    },
    comparison: {
      header: 'Cảnh dùng thẳng layout này, không có khung ngoài.',
      connector: 'Ký hiệu giữa hai cột: "vs", mũi tên, khác.',
      columnSurface: 'Tách cột khỏi nền chuyển động.',
      density: 'Cảnh nhiều nội dung cần thu khoảng cách.',
      padding: 'Lề khác nhau theo khổ dọc và ngang.',
      respectSafeArea: 'Tránh vùng bị giao diện mạng xã hội che.',
      delayFrames: 'Các cột vào theo khung hình.',
      durationFrames: 'Các cột vào theo khung hình.',
      staggerFrames: 'Các cột vào lệch nhau.',
      animate: 'Tắt chuyển động vào.',
    },
    focus: {
      header: 'Cảnh dùng thẳng layout này, không có khung ngoài.',
      mode: 'Phần bên nằm ở lề hoặc nổi trong góc hình.',
      side: 'Phần bên ở trái hoặc phải.',
      ratio: 'Bề rộng của phần bên.',
      pipCorner: 'Góc đặt khung hình nhỏ.',
      pipWidthPct: 'Bề rộng khung hình nhỏ.',
      pipMarginPx: 'Khoảng cách từ khung hình nhỏ tới mép.',
      asideSurface: 'Tách phần bên khỏi nền chuyển động.',
      asideTitle: 'Tên của khung hình nhỏ.',
      density: 'Cảnh nhiều nội dung cần thu khoảng cách.',
      padding: 'Lề khác nhau theo khổ dọc và ngang.',
      respectSafeArea: 'Tránh vùng bị giao diện mạng xã hội che.',
      delayFrames: 'Phần bên vào theo khung hình.',
      durationFrames: 'Phần bên vào theo khung hình.',
      animate: 'Tắt chuyển động vào.',
    },
  },
  slide: {
    shell: { padding: 'Khung slide cố định, cần chỉnh lề cho vừa nội dung.' },
    split: { align: 'Hai vùng cao thấp khác nhau trên cùng slide.' },
    grid: { align: 'Các ô cao thấp khác nhau trên cùng slide.' },
    comparison: { align: 'Hai cột cao thấp khác nhau trên cùng slide.', connector: 'Ký hiệu đặt giữa hai cột.' },
    focus: {
      mode: 'Phần bên nằm ở lề hoặc nổi trong hình.',
      side: 'Phần bên ở trái hoặc phải.',
      ratio: 'Bề rộng của phần bên.',
    },
  },
  book: {
    split: { align: 'Đoạn chữ và hình cao thấp khác nhau.' },
    grid: { align: 'Các ô cao thấp khác nhau.' },
    comparison: { align: 'Hai cột cao thấp khác nhau.', connector: 'Ký hiệu đặt giữa hai cột.' },
    focus: {
      mode: 'Phần bên nằm ở lề hoặc trong dòng chảy của bài.',
      side: 'Phần bên ở trái hoặc phải.',
      ratio: 'Bề rộng của phần bên.',
    },
  },
};
