import type { ShellLayoutProps } from "@webdocs/domain-visuals/contracts";

import { LayoutStyles, space } from "../layout-base.tsx";

export type BookSectionShellProps = ShellLayoutProps;

/** Khung dọc của một mục sách: phần đầu, nội dung, phần chân. Vùng không có nội dung thì không chiếm chỗ. */
export function BookSectionShell({ header, children, footer, gap = 24, className, style }: BookSectionShellProps) {
  return (
    <div
      data-layout="shell"
      className={className}
      style={{ display: "flex", flexDirection: "column", gap: space(gap), width: "100%", minWidth: 0, ...style }}
    >
      <LayoutStyles />
      {header ? <header data-part="section-header">{header}</header> : null}
      <div data-part="section-body" style={{ minWidth: 0 }}>
        {children}
      </div>
      {footer ? <footer data-part="section-footer">{footer}</footer> : null}
    </div>
  );
}
