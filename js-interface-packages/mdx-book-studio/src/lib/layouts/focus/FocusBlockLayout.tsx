import type { FocusLayoutProps } from "@webdocs/domain-visuals/contracts";
import type { CSSProperties } from "react";

import { LayoutStyles, space } from "../shell/layout-base.tsx";

export type FocusBlockMode = "marginalia" | "inset";
export type FocusBlockSide = "left" | "right";
export type FocusBlockRatio = "70-30" | "75-25" | "65-35";

export interface FocusBlockLayoutProps extends FocusLayoutProps {
  /** `marginalia`: phần bên ở lề. `inset`: phần bên nằm trong dòng chảy, chữ của tâm điểm bao quanh. */
  mode?: FocusBlockMode;
  side?: FocusBlockSide;
  /** Phần chia của tâm điểm và phần bên. */
  ratio?: FocusBlockRatio;
}

/** Một tâm điểm, phần còn lại lùi ra bên. Hẹp dưới 40em thì phần bên xuống dưới tâm điểm. */
export function FocusBlockLayout({
  focus,
  aside,
  mode = "marginalia",
  side = "right",
  ratio = "70-30",
  gap = 32,
  className,
  style,
}: FocusBlockLayoutProps) {
  if (!aside) {
    return (
      <div data-layout="focus" className={className} style={style}>
        <LayoutStyles />
        <div data-part="focus">{focus}</div>
      </div>
    );
  }
  const [main, sub] = ratio.split("-").map(Number);
  const tracks = [`minmax(0, ${main}fr)`, `minmax(0, ${sub}fr)`];
  const body = (
    <div key="focus" data-part="focus" style={{ minWidth: 0 }}>
      {focus}
    </div>
  );
  const margin = (
    <div key="aside" data-part="aside" style={{ minWidth: 0 }}>
      {aside}
    </div>
  );
  // Trong dòng chảy thì phần bên phải đứng trước để chữ bao quanh được.
  const asideFirst = mode === "inset" || side === "left";
  return (
    <div data-layout="focus" data-mode={mode} data-side={side} className={className} style={style}>
      <LayoutStyles />
      <div
        data-part="tracks"
        style={
          {
            "--bk-template": (side === "left" ? [...tracks].reverse() : tracks).join(" "),
            "--bk-side": side,
            "--bk-inset-width": `${sub}%`,
            "--bk-gap": space(gap),
            gap: space(gap),
          } as CSSProperties
        }
      >
        {asideFirst ? [margin, body] : [body, margin]}
      </div>
    </div>
  );
}
