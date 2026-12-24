// Đáp án mong đợi viết tay theo yêu cầu: công thức hiện đủ nét, và chữ Việt trong
// \text{...} là chữ liền, KaTeX không tự chồng dấu rời.
import { describe, expect, it } from "vitest";

import { renderMath } from "../src/lib/book/compiler/assets/render-math";

/** Chỉ lấy phần nhìn thấy, bỏ phần MathML dành cho trình đọc màn hình. */
const visible = (tex: string) => {
  const html = renderMath(tex, false);
  return html.slice(html.indexOf('class="katex-html"')).replaceAll(" ", " ");
};

describe("đầu ra", () => {
  it("gồm phần nhìn thấy và phần MathML; công thức riêng dòng được đánh dấu", () => {
    expect(renderMath("x", false)).toContain('class="katex-html"');
    expect(renderMath("x", false)).toContain("<math");
    expect(renderMath("x", true)).toContain("katex-display");
  });

  it("không chèn được HTML qua công thức", () => {
    expect(renderMath("a < b", false)).toContain("&lt;");
    expect(renderMath("\\text{<img src=x>}", false)).not.toContain("<img");
  });
});

// Đây là những thứ cách hiển thị cũ (MathML) làm mất; chủ dự án chọn B để giữ được chúng.
describe("không làm mất nét hay đổi ký hiệu", () => {
  it.each([
    ["gạch bỏ", "\\cancel{x}", /<line\b/],
    ["đóng khung", "\\boxed{x}", /fbox/],
    ["đường kẻ ngang trong bảng", "\\begin{array}{cc} a & b \\\\ \\hline c & d \\end{array}", /hline/],
    ["đường kẻ dọc trong bảng", "\\begin{array}{c|c} a & b \\end{array}", /vertical-separator|border-right/],
    ["chữ rỗng", "\\mathbb{R}", /mathbb/],
    ["chữ hoa kiểu viết tay", "\\mathcal{L}", /mathcal/],
  ])("%s", (_name, tex, expected) => {
    expect(visible(tex)).toMatch(expected);
  });
});

describe("chữ tiếng Việt trong công thức", () => {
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
