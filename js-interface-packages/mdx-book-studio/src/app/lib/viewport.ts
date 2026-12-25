import type { StudioViewportId } from "@webdocs/studio-shell";

export type ViewportPreset = StudioViewportId<"mdxbook">;

export const VIEWPORT_WIDTHS: Record<ViewportPreset, string> = {
  web: "100%",
  tablet: "768px",
  mobile: "390px",
  a4: "794px",
};
