import type { ComparisonLayoutProps, ComparisonSide } from "@webdocs/domain-visuals/contracts";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { LayoutStyles, space } from "../shell/layout-base.tsx";

export interface ComparisonBlockLayoutProps extends ComparisonLayoutProps {
  /** Hai cột cao thấp khác nhau. */
  align?: CSSProperties["alignItems"];
  /** Ký hiệu đặt giữa hai cột. */
  connector?: ReactNode;
}

const TONE_INK: Record<NonNullable<ComparisonSide["tone"]>, string> = {
  neutral: "var(--theme-tone-neutral-ink)",
  info: "var(--theme-tone-info-ink)",
  success: "var(--theme-tone-success-ink)",
  warning: "var(--theme-tone-warning-ink)",
  danger: "var(--theme-tone-danger-ink)",
};

function Side({ side, ruled }: { side: ComparisonSide; ruled: boolean }) {
  // Một bên có vạch sắc thái thì bên còn lại chừa đúng chỗ đó, để tiêu đề các cột thẳng hàng.
  const rule = side.tone ? TONE_INK[side.tone] : "transparent";
  return (
    <div
      data-part="cell"
      data-tone={side.tone}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: space(8),
        borderTop: ruled ? `var(--theme-stroke-primary) solid ${rule}` : undefined,
        paddingTop: ruled ? space(8) : undefined,
      }}
    >
      {side.badge ? <div data-part="side-badge">{side.badge}</div> : null}
      {side.title ? <div data-part="side-title" style={{ fontWeight: 700 }}>{side.title}</div> : null}
      {side.subtitle ? <div data-part="side-subtitle" style={{ color: "var(--theme-text-secondary)" }}>{side.subtitle}</div> : null}
      <div data-part="side-content">{side.content}</div>
      {side.summary ? <div data-part="side-summary" style={{ marginTop: "auto" }}>{side.summary}</div> : null}
    </div>
  );
}

/** Đặt các phương án cạnh nhau rồi kết luận. Từ ba phương án trở lên gập thành một cột sớm hơn. */
export function ComparisonBlockLayout({
  left,
  right,
  others = [],
  verdict,
  connector,
  gap = 24,
  align = "stretch",
  className,
  style,
}: ComparisonBlockLayoutProps) {
  const sides = [left, right, ...others];
  const template = sides.map(() => "minmax(0, 1fr)").join(connector ? " auto " : " ");
  return (
    <div data-layout="comparison" data-sides={sides.length > 2 ? "many" : "pair"} className={className} style={style}>
      <LayoutStyles />
      <div data-part="tracks" style={{ "--bk-template": template, gap: space(gap), alignItems: align } as CSSProperties}>
        {sides.map((side, index) => (
          <Fragment key={index}>
            {connector && index > 0 ? <div data-part="connector">{connector}</div> : null}
            <Side side={side} ruled={sides.some((item) => item.tone)} />
          </Fragment>
        ))}
      </div>
      {verdict ? (
        <div data-part="comparison-verdict" style={{ marginTop: space(gap), borderTop: "1px solid var(--theme-border)", paddingTop: space(12) }}>
          {verdict}
        </div>
      ) : null}
    </div>
  );
}
