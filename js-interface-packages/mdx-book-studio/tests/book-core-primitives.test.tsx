// Khối lõi về chữ, công thức, mã, ảnh, vật chứa của sách (plan-087, gói P5): đúng hợp đồng, màu theo theme, đọc được khi hẹp và khi in.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { createElement as h, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as lib from "../src/lib/index.ts";

type Any = ComponentType<any>;
const make = (name: string, props: object) => {
  const component = (lib as unknown as Record<string, Any>)[name];
  expect(component, name).toBeTypeOf("function");
  return renderToStaticMarkup(h(component, props));
};

describe("tên theo hợp đồng", () => {
  it("có đủ tên chuẩn, không còn tên cũ", () => {
    const names = Object.keys(lib);
    for (const name of ["BookCodeBlock", "BookMediaFrame", "BookQuoteBlock", "BookAudioView", "BookVideoView", "BookVideoPlayer", "BookSimulationView"]) {
      expect(names).toContain(name);
    }
    for (const name of ["BookQuotePullBlock", "AudioView", "VideoView", "VideoPlayer", "SimulationView"]) expect(names).not.toContain(name);
  });
});

describe("số khoa học", () => {
  it("giá trị là số; số mũ, sai số, khoảng và đơn vị", () => {
    const power = make("BookScientificNumber", { value: 6.022e23, exponent: 23, decimals: 3, unit: "mol⁻¹", title: "Số Avogadro" });
    expect(power).toContain("6.022");
    expect(power).toContain("<sup>23</sup>");
    expect(power).toContain("Số Avogadro");
    const uncertain = make("BookScientificNumber", { value: 6.6743e-11, exponent: -11, uncertainty: 1.5e-15, decimals: 5 });
    expect(uncertain).toContain("(6.67430 ± 0.00015)");
    const range = make("BookScientificNumber", { value: 1.5, rangeEnd: 2.5, decimals: 1, caption: "Khoảng đo" });
    expect(range).toContain("[1.5; 2.5]");
    expect(range).toContain("<figcaption");
    expect(make("BookScientificNumber", { value: 12, decimals: 0 })).toContain(">12<");
  });
});

describe("công thức", () => {
  it("ký hiệu chú thích được vẽ bằng KaTeX và tô theo màu chuỗi", () => {
    const out = make("BookAnnotatedEquation", {
      latex: "v = \\frac{\\Delta s}{\\Delta t}",
      annotations: [{ symbolLatex: "\\Delta t", meaning: "Khoảng thời gian", unit: "s", seriesIndex: 2 }],
      caption: "Vận tốc trung bình",
    });
    expect(out.match(/class="katex"/g)).toHaveLength(2);
    expect(out).toContain("var(--theme-series-2)");
    expect(out).not.toMatch(/<code[^>]*>\\Delta t/);
    expect(out).toContain("Vận tốc trung bình");
  });

  it("các bước thẳng dấu bằng theo &=, kèm lý do và bước nhấn", () => {
    const out = make("BookEquationDerivation", {
      steps: [
        { latex: "x^2 - 4 &= 0" },
        { latex: "&= (x-2)(x+2)", detail: "Hằng đẳng thức", emphasis: true },
      ],
      caption: "Phân tích đa thức",
    });
    expect(out).not.toContain("katex-error");
    expect(out.match(/<span data-part="step-left"/g)).toHaveLength(2);
    expect(out).toContain("Hằng đẳng thức");
    expect(out).toContain('data-emphasis="true"');
    expect(out).toContain("Phân tích đa thức");
  });

  it("công thức nằm trong từ nhấn vẫn được vẽ", () => {
    const out = make("BookRichMathText", { content: "==cực đại tại $x = 1$== và **$y_0$**" });
    expect(out.match(/class="katex"/g)).toHaveLength(2);
    expect(out).not.toContain("$x = 1$");
  });
});

describe("mã nguồn", () => {
  it("tô dòng và đánh số", () => {
    const out = make("BookCodeBlock", { code: "a\nb\nc\nd\ne", language: "python", highlightLines: "1,3-4", showLineNumbers: true, title: "vi_du.py", caption: "Năm dòng" });
    expect(out).toContain('data-block="code"');
    expect(out.match(/data-highlighted="true"/g)).toHaveLength(3);
    expect(out.match(/data-part="line-number"/g)).toHaveLength(5);
    expect(out).toContain("vi_du.py");
    expect(out).toContain("Năm dòng");
  });

  it("khi in, dòng dài xuống dòng thay vì bị cắt", () => {
    expect(make("BookCodeBlock", { code: "x" })).toMatch(/@media print[\s\S]*pre-wrap/);
  });
});

describe("khung ảnh, thẻ, so sánh, trích dẫn", () => {
  it("khung ảnh: src kèm alt, hoặc children; tỷ lệ và nguồn", () => {
    const image = make("BookMediaFrame", { src: "/a.png", alt: "Đồ thị", aspectRatio: "16 / 9", source: "SGK Toán 12", caption: "Hình 1", eager: true });
    expect(image).toContain('alt="Đồ thị"');
    expect(image).toContain("aspect-ratio:16 / 9");
    expect(image).toContain('loading="eager"');
    expect(image).toContain("SGK Toán 12");
    expect(make("BookMediaFrame", { children: "Nội dung tự vẽ" })).toContain("Nội dung tự vẽ");
  });

  it("thẻ nội dung: tiêu đề, kiểu và sắc thái", () => {
    const out = make("BookSurfaceCard", { title: "Ghi nhớ", variant: "outline", tone: "warning", children: "x" });
    expect(out).toContain('data-variant="outline"');
    expect(out).toContain("Ghi nhớ");
    expect(out).toContain("var(--theme-tone-warning-soft)");
    expect(make("BookSurfaceCard", { radius: "lg", children: "x" })).toContain("var(--theme-radius-lg)");
  });

  it("so sánh có tiêu đề và không tràn ở 360px", () => {
    const out = make("BookBeforeAfterCompare", { title: "Rút gọn", before: "a", after: "b" });
    expect(out).toContain("Rút gọn");
    expect(out).toContain("min(260px, 100%)");
  });

  it("trích dẫn", () => {
    expect(make("BookQuoteBlock", { quote: "Q", author: "A" })).toContain('data-block="book-quote-block"');
  });
});

it("chữ, mã, ảnh và vật chứa không viết mã màu", () => {
  const root = path.resolve(import.meta.dirname, "../src/lib/primitives");
  for (const folder of ["typography", "code", "media", "surfaces"]) {
    for (const file of readdirSync(path.join(root, folder))) {
      expect(readFileSync(path.join(root, folder, file), "utf8"), file).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    }
  }
});
