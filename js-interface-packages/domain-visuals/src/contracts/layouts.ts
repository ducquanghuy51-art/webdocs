/** Năm nhóm layout và tên vùng nội dung (guide-008, mục 7). Mã vẽ vẫn riêng ở mỗi studio. */
import type { CSSProperties, ReactNode } from 'react';
import type { SpacingStep } from '@webdocs/scene-renderer/theme';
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

/** Phần chia của `primary` và `secondary`. */
export type SplitRatio = '1:1' | '3:2' | '2:3' | '2:1' | '1:2';

export interface SplitLayoutProps extends LayoutBaseProps {
  readonly primary: ReactNode;
  readonly secondary: ReactNode;
  readonly ratio?: SplitRatio;
}

export interface GridLayoutItem {
  readonly id: string;
  readonly content: ReactNode;
  readonly columnSpan?: number;
  readonly rowSpan?: number;
}

export interface GridLayoutProps extends LayoutBaseProps {
  readonly items: readonly GridLayoutItem[];
  readonly columns?: 1 | 2 | 3 | 4;
}

export interface ComparisonLayoutProps extends LayoutBaseProps {
  readonly left: ReactNode;
  readonly right: ReactNode;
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
    regions: { left: 'Bên trái', right: 'Bên phải', verdict: 'Kết luận' },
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
