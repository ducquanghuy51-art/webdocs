// Đáp án mong đợi viết tay theo ba yêu cầu trong plan.md (M1 nhóm 1, cách A):
// chữ Việt không bị tách dấu, dấu đạo hàm đặt liền sau chữ, tên hàm không dính toán hạng.
import { describe, expect, it } from "vitest";

import { mathmlLimitation, renderMath } from "../src/compiler/render-math";

const SPACE = '<mspace width="0.1667em"/>';
/**
 * Bỏ phần ghi lại mã TeX gốc, chỉ xét phần hiển thị. KaTeX ghi khoảng trắng trong \text
 * thành khoảng trắng không ngắt (U+00A0) để giữ khoảng; ở đây coi như khoảng trắng thường.
 */
const shown = (tex: string) =>
  renderMath(tex, false)
    .replace(/<annotation[\s\S]*?<\/annotation>/, "")
    .replaceAll(" ", " ");

describe("chữ tiếng Việt trong \\text{...}", () => {
  it.each(["ễ ữ ặ ợ ỷ", "mọi đạo hàm", "Ế Ộ Ữ Ặ Ỷ Đ đ", "nếu và chỉ nếu"])("%s giữ nguyên chữ liền", (text) => {
    const output = shown(`\\text{${text}}`);
    expect(output.normalize("NFC")).toContain(`<mtext>${text.normalize("NFC")}</mtext>`);
    expect(output).not.toContain('<mover accent="true"><mtext>');
  });

  it("dấu mũ trong công thức (\\hat) không bị đổi", () => {
    expect(shown("\\hat{x}")).toContain('<mover accent="true"><mi>x</mi>');
  });
});

describe("dấu đạo hàm", () => {
  it("đặt liền sau chữ, không nằm trong chỉ số trên", () => {
    const output = shown("f'(x)");
    expect(output).not.toContain("<msup>");
    expect(output).toContain('<mrow><mi>f</mi><mo lspace="0em" rspace="0em">′</mo></mrow>');
  });

  it("số mũ thường vẫn là chỉ số trên", () => {
    expect(shown("x^2")).toContain("<msup>");
  });
});

describe("khoảng quanh tên hàm", () => {
  const count = (tex: string) => shown(tex).split(SPACE).length - 1;

  it("thêm khoảng sau tên hàm khi theo sau không phải ngoặc", () => {
    expect(count("\\sin x")).toBe(1);
    expect(count("\\sin(x)")).toBe(0);
  });

  it("thêm khoảng trước tên hàm khi đứng sau một toán hạng", () => {
    expect(count("a \\ln b")).toBe(2);
    expect(count("a + \\ln b")).toBe(1);
  });

  it("lim có chỉ số dưới: khoảng nằm sau cả cụm, không nằm trong cụm", () => {
    const output = shown("\\lim_{x \\to 0} x");
    expect(output).toContain(`</msub>${SPACE}<mi>x</mi>`);
    expect(count("\\lim_{x \\to 0} x")).toBe(1);
  });
});

// Mã ký tự mong đợi lấy từ bảng Unicode (Letterlike Symbols, Mathematical Alphanumeric Symbols).
describe("kiểu chữ toán giữ đúng ký hiệu", () => {
  it.each([
    ["\\mathbb{R}", "ℝ"],
    ["\\mathbb{N}", "ℕ"],
    ["\\mathbb{Z}", "ℤ"],
    ["\\mathbb{A}", "\u{1D538}"],
    ["\\mathcal{L}", "ℒ"],
    ["\\mathcal{A}", "\u{1D49C}"],
    ["\\mathfrak{g}", "\u{1D524}"],
    ["\\mathbf{v}", "\u{1D42F}"],
    ["\\mathbf{12}", "\u{1D7CF}\u{1D7D0}"],
    ["\\boldsymbol{\\alpha}", "\u{1D736}"],
  ])("%s thành đúng ký tự", (tex, expected) => {
    expect(shown(tex)).toContain(`>${expected}<`);
  });

  it("chữ thường và \\mathrm không bị đổi", () => {
    expect(shown("R")).toContain("<mi>R</mi>");
    expect(shown("\\mathrm{d}x")).toContain('<mi mathvariant="normal">d</mi>');
  });
});

describe("thứ cách A không vẽ được thì phải báo, không âm thầm bỏ", () => {
  it.each([
    ["\\cancel{x}", /gạch bỏ|đóng khung/],
    ["\\boxed{x}", /gạch bỏ|đóng khung/],
    ["\\begin{array}{c|c} a & b \\end{array}", /đường kẻ/],
    ["\\begin{array}{cc} a & b \\\\ \\hline c & d \\end{array}", /đường kẻ/],
  ])("%s", (tex, message) => {
    expect(mathmlLimitation(renderMath(tex, true))).toMatch(message);
  });

  it.each(["x^2", "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", "\\begin{aligned} a &= b \\end{aligned}"])(
    "%s không bị chặn",
    (tex) => {
      expect(mathmlLimitation(renderMath(tex, true))).toBeUndefined();
    },
  );
});

describe("đầu ra", () => {
  it("chỉ gồm thẻ math, không còn lớp bọc của KaTeX; công thức riêng dòng được đánh dấu", () => {
    expect(renderMath("x", false)).toMatch(/^<math[\s\S]*<\/math>$/);
    expect(renderMath("x", true)).toContain('display="block"');
  });

  it("không chèn được HTML qua công thức", () => {
    expect(renderMath("a < b", false)).toContain("&lt;");
    expect(renderMath("\\text{<img src=x>}", false)).not.toContain("<img");
  });

  it("vẫn dựng được cách B để so sánh", () => {
    expect(renderMath("x", false, "katex-html")).toContain('class="katex');
  });
});
