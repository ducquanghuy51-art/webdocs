// Phần chung của năm layout: khoảng cách theo thang của theme và luật co theo bề rộng.
// Layout chỉ chia chỗ, không mang nội dung. Bề rộng đo trên chính vùng chứa (container query), tính bằng em
// nên đổi cỡ chữ đọc hay đổi khổ giấy thì điểm gập đổi theo.
import type { SpacingStep } from "@webdocs/scene-renderer/theme";

// Ghi đủ tên biến để phép kiểm tên biến CSS đọc được.
const SPACE: Record<SpacingStep, string> = {
  4: "var(--theme-space-4)",
  8: "var(--theme-space-8)",
  12: "var(--theme-space-12)",
  16: "var(--theme-space-16)",
  24: "var(--theme-space-24)",
  32: "var(--theme-space-32)",
  48: "var(--theme-space-48)",
  64: "var(--theme-space-64)",
};
export const space = (step: SpacingStep) => SPACE[step];

const CSS = `
[data-layout] { container: bk-layout / inline-size; width: 100%; min-width: 0; overflow-wrap: break-word; }
[data-layout] > [data-part="tracks"] { display: grid; min-width: 0; }
[data-layout] [data-part="cell"] { min-width: 0; }
[data-layout="split"] > [data-part="tracks"] { grid-template-columns: var(--bk-template); }
[data-layout="grid"] > [data-part="tracks"] { grid-template-columns: repeat(var(--bk-columns), minmax(0, 1fr)); }
[data-layout="grid"] > [data-part="tracks"] > [data-part="cell"] { grid-column: span var(--bk-col-span); grid-row: span var(--bk-row-span); }
[data-layout="comparison"] > [data-part="tracks"] { grid-template-columns: var(--bk-template); }
[data-layout="comparison"] [data-part="connector"] { align-self: center; justify-self: center; }
[data-layout="focus"] > [data-part="tracks"] { grid-template-columns: var(--bk-template); align-items: start; }
[data-layout="focus"][data-mode="inset"] > [data-part="tracks"] { display: flow-root; }
[data-layout="focus"][data-mode="inset"] > [data-part="tracks"] > [data-part="aside"] { float: var(--bk-side); width: var(--bk-inset-width); }
[data-layout="focus"][data-mode="inset"][data-side="right"] [data-part="aside"] { margin: 0 0 var(--bk-gap) var(--bk-gap); }
[data-layout="focus"][data-mode="inset"][data-side="left"] [data-part="aside"] { margin: 0 var(--bk-gap) var(--bk-gap) 0; }

@container bk-layout (max-width: 40em) {
  [data-layout="grid"] > [data-part="tracks"] { grid-template-columns: repeat(min(var(--bk-columns), 2), minmax(0, 1fr)); }
  [data-layout="grid"] > [data-part="tracks"] > [data-part="cell"] { grid-column: span min(var(--bk-col-span), 2); }
  [data-layout="comparison"][data-sides="many"] > [data-part="tracks"] { grid-template-columns: minmax(0, 1fr); }
  [data-layout="focus"] > [data-part="tracks"] { grid-template-columns: minmax(0, 1fr); }
  [data-layout="focus"] > [data-part="tracks"] > [data-part="focus"] { order: 1; }
  [data-layout="focus"] > [data-part="tracks"] > [data-part="aside"] { order: 2; }
  [data-layout="focus"][data-mode="inset"] > [data-part="tracks"] { display: grid; }
  [data-layout="focus"][data-mode="inset"] > [data-part="tracks"] > [data-part="aside"] { float: none; width: auto; margin: var(--bk-gap) 0 0; }
}

@container bk-layout (max-width: 30em) {
  [data-layout="split"] > [data-part="tracks"],
  [data-layout="comparison"] > [data-part="tracks"] { grid-template-columns: minmax(0, 1fr); }
  [data-layout="grid"] > [data-part="tracks"] { grid-template-columns: minmax(0, 1fr); }
  [data-layout="grid"] > [data-part="tracks"] > [data-part="cell"] { grid-column: auto; grid-row: auto; }
}
`;

/** React gộp các thẻ cùng `href` thành một và đưa lên đầu trang, nên không cần nạp CSS riêng. */
export const LayoutStyles = () => (
  <style href="mdx-books-layouts" precedence="mdx-books">
    {CSS}
  </style>
);
