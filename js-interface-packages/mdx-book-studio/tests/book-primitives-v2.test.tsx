import { it } from "vitest";
import React from "react";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import {
  BookAnnotatedEquation,
  BookBeforeAfterCompare,
  BookEquationDerivation,
  BookFootnoteBar,
  BookQuotePullBlock,
  BookRichMathText,
  BookScientificNumber,
  BookSectionHeader,
  BookTopicPillBar,
} from "../src/lib/index.ts";

it("9 primitives mdx-book render SSR", async () => {

  const htmlRich = renderToStaticMarkup(
    <BookRichMathText content="Định lý **Pythagore**: $a^2 + b^2 = c^2$ và ==bất biến==." />,
  );
  assert.match(htmlRich, /data-block="book-rich-math-text"/);
  assert.match(htmlRich, /katex/);

  const htmlNum = renderToStaticMarkup(
    <BookScientificNumber label="Tốc độ ánh sáng" value="2.998" exponent={8} unit="m/s" />,
  );
  assert.match(htmlNum, /data-block="book-scientific-number"/);
  assert.match(htmlNum, /tabular-nums/);

  const htmlAnn = renderToStaticMarkup(
    <BookAnnotatedEquation
      title="Định luật II Newton"
      latex="F = m \cdot a"
      annotations={[{ symbol: "F", meaning: "Hợp lực tác dụng", unit: "N" }]}
    />,
  );
  assert.match(htmlAnn, /data-block="book-annotated-equation"/);

  const htmlDeriv = renderToStaticMarkup(
    <BookEquationDerivation
      title="Biến đổi tương đương"
      steps={[
        { latex: "x^2 - 4 = 0", reason: "Phương trình ban đầu" },
        { latex: "(x - 2)(x + 2) = 0", reason: "Hằng đẳng thức", highlight: true },
      ]}
    />,
  );
  assert.match(htmlDeriv, /data-block="book-equation-derivation"/);

  const htmlHeader = renderToStaticMarkup(
    <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Khái niệm Bất biến" subtitle="Tóm tắt mở đầu" />,
  );
  assert.match(htmlHeader, /data-block="book-section-header"/);

  const htmlFoot = renderToStaticMarkup(
    <BookFootnoteBar items={[{ marker: "1", text: "Theo giáo trình Toán rời rạc" }]} />,
  );
  assert.match(htmlFoot, /data-block="book-footnote-bar"/);

  const htmlQuote = renderToStaticMarkup(
    <BookQuotePullBlock quote="Toán học là nghệ thuật đặt cùng một cái tên cho những sự vật khác nhau." author="H. Poincaré" />,
  );
  assert.match(htmlQuote, /data-block="book-quote-pull-block"/);

  const htmlPills = renderToStaticMarkup(
    <BookTopicPillBar items={[{ label: "Giải tích" }, { label: "Đạo hàm", highlighted: true }]} metaBadge="15 phút" />,
  );
  assert.match(htmlPills, /data-block="book-topic-pill-bar"/);

  const htmlCompare = renderToStaticMarkup(
    <BookBeforeAfterCompare before="Chưa tối ưu" after="Đã tối ưu" caption="So sánh hai phương án" />,
  );
  assert.match(htmlCompare, /data-block="book-before-after-compare"/);

  console.log("book-primitives-v2.test.tsx PASS (9/9 components)");
});

