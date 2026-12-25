import type { ReactNode } from "react";
import { BookThemeProvider, type CanonicalThemeId } from "../../lib/book/themes/book-theme";
import { VIEWPORT_WIDTHS, type ViewportPreset } from "../lib/viewport";

/** Bản xem trước: chỗ duy nhất trong bàn làm việc mang theme sách và khổ đọc. */
export function BookPreview({ theme, viewport, children }: { theme: CanonicalThemeId; viewport: ViewportPreset; children: ReactNode }) {
  return (
    <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
      <BookThemeProvider theme={theme}>{children}</BookThemeProvider>
    </div>
  );
}
