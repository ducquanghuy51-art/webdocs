import type { ScientificNumberProps } from "@webdocs/domain-visuals/contracts";
import { splitScientific } from "@webdocs/domain-visuals/typography";

import { BookFrameCaption, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";

export type BookScientificNumberProps = ScientificNumberProps;

/** Số đo với số mũ, sai số hoặc khoảng. Đứng trong dòng; có chú thích thì thành một khối. */
export function BookScientificNumber({
  value,
  mode,
  decimals = 2,
  exponent,
  uncertainty,
  rangeEnd,
  unit,
  title,
  caption,
  className,
  style,
}: BookScientificNumberProps) {
  const kind =
    mode ?? (rangeEnd !== undefined ? "range" : exponent !== undefined ? "scientific" : uncertainty !== undefined ? "uncertainty" : "standard");
  const power = exponent ?? (kind === "scientific" ? splitScientific(value).exp : 0);
  const digits = Math.max(0, Math.min(6, Math.round(decimals)));
  // Sai số và cận trên cùng thang lũy thừa với giá trị.
  const text = (number: number) => (number / 10 ** power).toFixed(digits);
  let body = text(value);
  if (kind === "range") body = `[${text(value)}; ${text(rangeEnd ?? value)}]`;
  else if (uncertainty !== undefined) {
    body = `${text(value)} ± ${text(uncertainty)}`;
    if (power !== 0 || unit) body = `(${body})`;
  }

  const line = (
    <span
      data-part="value-line"
      style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "baseline", columnGap: "0.35em", fontVariantNumeric: "tabular-nums" }}
    >
      {title ? <span style={{ color: "var(--theme-text-secondary)" }}>{title.normalize("NFC")}:</span> : null}
      <span data-part="value" style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
        {body}
        {power !== 0 ? (
          <>
            {" × 10"}
            <sup>{power}</sup>
          </>
        ) : null}
      </span>
      {unit ? <span style={{ color: "var(--theme-text-secondary)", fontSize: SMALL_TEXT }}>{unit.normalize("NFC")}</span> : null}
    </span>
  );
  const props = { className, "data-block": "book-scientific-number", style: { color: "var(--theme-text-primary)", ...style } };
  return caption ? (
    <figure {...props} style={{ margin: 0, ...props.style }}>
      {line}
      <BookFrameCaption>{caption}</BookFrameCaption>
    </figure>
  ) : (
    <span {...props}>{line}</span>
  );
}
