// Lối vào "mdx-books/reader". Web dùng thư viện phải nạp thêm "mdx-books/themes/classic.css",
// và "mdx-books/themes/modern.css", "mdx-books/themes/notebook.css" nếu có sách dùng giao diện đó.
export { LessonView } from "./lesson-view.tsx";
export { PreviewProvider, type PreviewLoader } from "./preview.tsx";
export { BookToc } from "./book-toc.tsx";
export { BookCover, BookPage } from "./book-page.tsx";
export { LessonNav } from "./lesson-nav.tsx";
export { LockedLesson, type LockedLessonPage } from "./locked-lesson.tsx";
export { ReaderToolbar } from "./reader-toolbar.tsx";
export { ReaderOptions } from "./reader-options.tsx";
export {
  READER_PREFERENCES_SCRIPT,
  READER_VIEWS,
  TEXT_SIZES,
  type ReaderViewId,
  type TextSizeId,
} from "./preferences.ts";
export { DoneCount, DoneMark, LessonDone, ProgressProvider, StartReading } from "./progress.tsx";
export { browserProgressStore, type ProgressStore } from "./progress-store.ts";
export type { AssetUrl, LessonHref, LinkComponent, MediaUrl, SimulationUrl } from "./links.ts";
export {
  CLASSIC_THEMES,
  ClassicTheme,
  isClassicThemeId,
  type ClassicThemeId,
} from "./themes/classic/theme-root.tsx";
export { BookTheme } from "./themes/book-theme.tsx";
export { SearchForm, SearchResults, searchResultHref } from "./search.tsx";
