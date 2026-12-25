import type { SplitLayoutProps } from "@webdocs/domain-visuals/contracts";
import type { CSSProperties } from "react";

import { LayoutStyles, space } from "../shell/layout-base.tsx";

export interface SplitBlockLayoutProps extends SplitLayoutProps {
  /** Đoạn chữ và hình cao thấp khác nhau. */
  align?: CSSProperties["alignItems"];
}

/** Hai vùng cạnh nhau; hẹp dưới 30em thì xếp dọc, `primary` ở trên. */
export function SplitBlockLayout({ primary, secondary, ratio = [1, 1], gap = 24, align = "start", className, style }: SplitBlockLayoutProps) {
  const template = `minmax(0, ${ratio[0]}fr) minmax(0, ${ratio[1]}fr)`;
  return (
    <div data-layout="split" className={className} style={style}>
      <LayoutStyles />
      <div data-part="tracks" style={{ "--bk-template": template, gap: space(gap), alignItems: align } as CSSProperties}>
        <div data-part="cell">{primary}</div>
        <div data-part="cell">{secondary}</div>
      </div>
    </div>
  );
}
