// Lối vào "mdx-books/reader". Web dùng thư viện phải nạp thêm "mdx-books/themes/classic.css".
export { LessonView } from "./lesson-view.tsx";
export { BookToc } from "./book-toc.tsx";
export { LessonNav } from "./lesson-nav.tsx";
export type { LessonHref, LinkComponent } from "./links.ts";
export {
  CLASSIC_THEMES,
  ClassicTheme,
  isClassicThemeId,
  type ClassicThemeId,
} from "./themes/classic/theme-root.tsx";
