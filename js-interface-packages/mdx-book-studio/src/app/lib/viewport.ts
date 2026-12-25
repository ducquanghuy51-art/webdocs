export type ViewportPreset = "web" | "tablet" | "mobile" | "a4";

export const VIEWPORT_WIDTHS: Record<ViewportPreset, string> = {
  web: "100%",
  tablet: "768px",
  mobile: "390px",
  a4: "794px",
};
