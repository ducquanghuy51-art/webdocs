"use client";

// Chữ và công thức của template. Chữ nhận `$…$` và `==từ nhấn==`; trường `…Latex` là mã LaTeX trần.
import { parseRichMathTokens } from "@webdocs/domain-visuals/typography";
import katex from "katex";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const toHtml = (latex: string, displayMode: boolean) =>
  katex.renderToString(latex, { displayMode, throwOnError: false, strict: false, trust: false });

/** Chữ trong dòng, dùng được trong tiêu đề, đoạn văn và danh sách. */
export function BookText({ text }: { text: string }) {
  return parseRichMathTokens(text).map((token, index) => {
    switch (token.kind) {
      case "text":
        return token.content;
      case "bold":
      case "highlight":
        return <strong key={index}>{token.content}</strong>;
      default:
        return <span key={index} dangerouslySetInnerHTML={{ __html: toHtml(token.content, token.kind === "display-math") }} />;
    }
  });
}

/**
 * Công thức đứng riêng, canh giữa. Công thức rộng hơn cột được thu cỡ theo bề rộng cột (kể cả khi in,
 * vì CSS tính lại theo khổ giấy); khi chưa chạy JavaScript thì cuộn ngang trong chỗ của nó.
 */
export function BookDisplayFormula({ latex }: { latex: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [widthEm, setWidthEm] = useState<number>();

  useEffect(() => {
    let live = true;
    const measure = () => {
      const formula = host.current?.querySelector<HTMLElement>(".katex-display > .katex");
      if (!live || !formula) return;
      formula.style.width = "max-content";
      const size = parseFloat(getComputedStyle(formula).fontSize);
      // Thêm 2% để làm tròn phông không sinh thanh cuộn.
      if (size > 0) setWidthEm((formula.scrollWidth / size) * 1.02);
      formula.style.width = "";
    };
    measure();
    void document.fonts?.ready.then(measure);
    return () => {
      live = false;
    };
  }, [latex]);

  return (
    <div data-part="formula-band">
      <div
        ref={host}
        data-part="formula-fit"
        style={widthEm ? ({ "--formula-em": widthEm.toFixed(2) } as CSSProperties) : undefined}
      >
        <div data-part="formula-scroll" dangerouslySetInnerHTML={{ __html: toHtml(latex, true) }} />
      </div>
    </div>
  );
}
