// Canonical Slot 1: Core Runtime, Tokens, State, Preferences, Progress, Links, Text & Types
export { BookStyleProvider, useBookStyle } from "./runtime/index.ts";
export {
  CLASSIC_THEMES,
  isClassicThemeId,
  BOOK_CORE_TOKENS,
  BOOK_SPACING_SCALE,
  BOOK_TYPOGRAPHY_STANDARDS,
  buildBookThemeCssVars,
  type BookCoreThemeTokens,
} from "./tokens/index.ts";
export { NOT_LOADED, progressState, type ProgressState } from "./state/index.ts";
export {
  isTextSizeId,
  isReaderViewId,
  TEXT_SIZES,
  type TextSizeId,
  DEFAULT_TEXT_SIZE,
  READER_VIEWS,
  type ReaderViewId,
  DEFAULT_READER_VIEW,
  PREFERENCE_KEYS,
  PREFERENCE_ATTRIBUTES,
  READER_PREFERENCES_SCRIPT,
  useReaderPreferences,
  type ReaderPreferences,
} from "./preferences/index.ts";
export { browserProgressStore, ProgressProvider, useProgress } from "./progress/index.ts";
export {
  type LessonHref,
  type LinkComponent,
  type SimulationUrl,
  type MediaUrl,
  type AssetUrl,
  useRefTarget,
} from "./links/index.ts";
export { plainText, romanNumeral } from "./text/index.ts";
export {
  type ProgressStore,
  type ClassicThemeId,
  type BookThemeId,
} from "./types/index.ts";
