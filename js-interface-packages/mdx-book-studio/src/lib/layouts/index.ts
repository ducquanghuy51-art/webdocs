// Canonical Slot 2: Pure Book Spatial Layouts (Zero Reverse Re-exports)
export { BookSectionShell, type BookSectionShellProps } from "./shell/index.ts";
export {
  SplitBlockLayout,
  type SplitBlockLayoutProps,
  type SplitBlockRatio,
} from "./split/index.ts";
export { GridBlockLayout, type GridBlockLayoutProps } from "./grid/index.ts";
export {
  ComparisonBlockLayout,
  type ComparisonBlockColumn,
  type ComparisonBlockLayoutProps,
} from "./comparison/index.ts";
export {
  FocusBlockLayout,
  type FocusBlockLayoutProps,
  type FocusBlockMode,
  type FocusBlockSide,
} from "./focus/index.ts";
