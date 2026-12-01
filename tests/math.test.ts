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
  renderMath(tex, false, "mathml")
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
    expect(mathmlLimitation(renderMath(tex, true, "mathml"))).toMatch(message);
  });

  it.each(["x^2", "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", "\\begin{aligned} a &= b \\end{aligned}"])(
    "%s không bị chặn",
    (tex) => {
      expect(mathmlLimitation(renderMath(tex, true, "mathml"))).toBeUndefined();
    },
  );
});

describe("đầu ra", () => {
  it("cách A chỉ gồm thẻ math; công thức riêng dòng được đánh dấu", () => {
    expect(renderMath("x", false, "mathml")).toMatch(/^<math[\s\S]*<\/math>$/);
    expect(renderMath("x", true, "mathml")).toContain('display="block"');
  });

  it.each(["mathml", "katex-html"] as const)("%s: không chèn được HTML qua công thức", (style) => {
    expect(renderMath("a < b", false, style)).toContain("&lt;");
    expect(renderMath("\\text{<img src=x>}", false, style)).not.toContain("<img");
  });

  it("mặc định là cách B", () => {
    expect(renderMath("x", false)).toContain('class="katex-html"');
  });
});

// Yêu cầu: chữ Việt trong \text{...} phải là chữ liền, KaTeX không tự chồng dấu rời.
describe("cách B: chữ tiếng Việt trong công thức", () => {
  /** Chỉ lấy phần nhìn thấy, bỏ phần MathML dành cho trình đọc màn hình. */
  const visible = (tex: string) => {
    const html = renderMath(tex, false);
    return html.slice(html.indexOf('class="katex-html"')).replaceAll(" ", " ");
  };
  const textOnly = (html: string) => html.replace(/^[^>]*>/, "").replace(/<[^>]+>/g, "");
  // Đủ 12 chữ cái nguyên âm × 6 thanh, cùng chữ đ; viết tay để đối chiếu.
  const ALPHABET =
    "aàáảãạăằắẳẵặâầấẩẫậeèéẻẽẹêềếểễệiìíỉĩịoòóỏõọôồốổỗộơờớởỡợuùúủũụưừứửữựyỳýỷỹỵđ";

  it.each([ALPHABET, ALPHABET.toUpperCase()])("giữ nguyên từng chữ, không chồng dấu: %s", (letters) => {
    const html = visible(`\\text{${letters}}`);
    expect(textOnly(html)).toContain(letters.normalize("NFC"));
    expect(html).not.toContain("accent");
  });

  it.each(["\\text{mọi giá trị đạo hàm}", "\\textbf{Kết luận: đúng}", "\\textit{nếu và chỉ nếu}"])(
    "%s không chồng dấu",
    (tex) => {
      expect(visible(tex)).not.toContain("accent");
    },
  );

  it("chữ gõ dạng dấu rời (NFD) cũng được ghép lại", () => {
    const html = visible(`\\text{${"nếu".normalize("NFD")}}`);
    expect(textOnly(html)).toContain("nếu".normalize("NFC"));
  });

  // KaTeX ghi chiều cao nó dùng để dàn vào "katex-strut". Chữ hoa hai dấu cao hơn hẳn
  // chữ "M" (khoảng 0,68 em), nên chiều cao này phải lớn hơn, và dấu nặng phải có phần sâu.
  const strut = (tex: string) => {
    const style = /class="katex-strut" style="height:([\d.]+)em;(?:vertical-align:-([\d.]+)em;)?"/.exec(
      visible(tex),
    );
    if (!style) throw new Error("Không thấy katex-strut.");
    const depth = Number(style[2] ?? 0);
    return { height: Number(style[1]) - depth, depth };
  };

  it("KaTeX chừa đủ chiều cao cho chữ hai dấu và chiều sâu cho dấu nặng", () => {
    expect(strut("\\text{M}").height).toBeLessThan(0.7);
    for (const tex of ["\\text{Ễ}", "\\textbf{Ổ}", "\\textit{Ắ}"]) {
      expect(strut(tex).height).toBeGreaterThanOrEqual(0.95);
    }
    expect(strut("\\text{Ộ}").depth).toBeGreaterThanOrEqual(0.25);
    expect(strut("\\text{ế}").height).toBeGreaterThanOrEqual(0.75);
  });

  it("chữ toán thường không đổi chiều cao", () => {
    expect(strut("x").height).toBeCloseTo(0.4306, 3);
    expect(strut("\\text{M}").height).toBeCloseTo(0.6833, 3);
  });

  it("dấu toán học như \\hat vẫn là dấu đặt trên chữ", () => {
    expect(visible("\\hat{x}")).toContain("accent");
  });

  it("chữ có dấu ngoài \\text{...} vẫn bị báo lỗi", () => {
    expect(() => renderMath("đạo = 1", false)).toThrow();
  });
});
