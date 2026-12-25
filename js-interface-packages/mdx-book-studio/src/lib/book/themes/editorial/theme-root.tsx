import type { ReactNode } from "react";
import {
  CLASSIC_THEMES,
  isClassicThemeId,
  type ClassicThemeId,
} from "../../../core/tokens/classic-theme-tokens.ts";

export { CLASSIC_THEMES, isClassicThemeId, type ClassicThemeId };

/** Vùng áp theme. Web quyết định vùng này lớn đến đâu, ví dụ cả trang. */
export function ClassicTheme({ theme, children }: { theme: ClassicThemeId; children: ReactNode }) {
  return (
    <div data-style="editorial" data-theme={theme}>
      {children}
    </div>
  );
}
