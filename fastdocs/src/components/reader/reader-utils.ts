export type ReaderThemeId = "giay" | "sepia" | "dem";

export function isInteractiveInput(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toUpperCase();
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "BUTTON" ||
    tag === "SELECT" ||
    tag === "A" ||
    target.isContentEditable
  );
}

export function persistReaderTheme(value: ReaderThemeId) {
  document.getElementById("reader-theme-root")?.setAttribute("data-book-theme", value);
  document.cookie = `fd_reader_theme=${value}; path=/; max-age=31536000; samesite=lax`;
}

export function clampReaderFontSize(currentPx: number, delta: number): number {
  return Math.min(24, Math.max(16, currentPx + delta));
}

export function persistReaderFontSize(nextPx: number) {
  document.cookie = `fd_reader_font_size=${nextPx}; path=/; max-age=31536000; samesite=lax`;
}
