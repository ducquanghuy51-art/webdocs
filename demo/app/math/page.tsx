// Trang so sánh hai cách hiển thị công thức. Bỏ đi sau khi chủ dự án chọn xong.
import Link from "next/link";

import { renderMath, type MathStyle } from "../../../src/compiler/render-math";
import { ThemedArea } from "../../components/theme-choice";

import "katex/dist/katex.min.css";

const SAMPLES: { name: string; tex: string }[] = [
  { name: "Đạo hàm", tex: "f'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}" },
  { name: "Phân số, căn", tex: "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
  { name: "Tổng, tích phân", tex: "\\sum_{k=1}^{n} k = \\dfrac{n(n+1)}{2}, \\quad \\int_0^1 x^2 \\, dx = \\dfrac{1}{3}" },
  { name: "Ma trận, ngoặc lớn", tex: "A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}, \\quad \\left( 1 + \\dfrac{1}{n} \\right)^n" },
  { name: "Hệ phương trình", tex: "f(x) = \\begin{cases} x^2 & \\text{nếu } x \\ge 0 \\\\ -x & \\text{nếu } x < 0 \\end{cases}" },
  { name: "Tên hàm", tex: "\\sin x + \\cos(2x) + a \\ln b + h b" },
  { name: "Chữ Việt", tex: "\\text{Ễ Ữ Ặ Ợ ỷ, mọi giá trị đạo hàm}" },
  { name: "Véc-tơ, ký hiệu", tex: "\\vec{u} \\cdot \\overrightarrow{AB}, \\ \\hat{x}, \\ \\overline{z}, \\ \\alpha, \\beta, \\Delta \\in \\mathbb{R}" },
  { name: "Kiểu chữ toán", tex: "\\mathbb{R}, \\mathbb{N}, \\ \\mathcal{L}, \\mathfrak{g}, \\ \\mathbf{v}, \\boldsymbol{\\alpha}" },
  { name: "Biến đổi nhiều dòng (căn thẳng dấu bằng)", tex: "\\begin{aligned} (a+b)^2 &= (a+b)(a+b) \\\\ &= a^2 + 2ab + b^2 \\end{aligned}" },
  { name: "Gạch bỏ, đóng khung", tex: "\\dfrac{\\cancel{(x-3)}(x+3)}{\\cancel{x-3}} = \\boxed{x+3}" },
  { name: "Bảng có đường kẻ", tex: "\\begin{array}{c|cc} x & 1 & 2 \\\\ \\hline y & 3 & 4 \\end{array}" },
  { name: "Hóa học",tex: "\\ce{2H2 + O2 -> 2H2O}, \\quad \\ce{SO4^2-}, \\quad \\ce{CaCO3 <=> CaO + CO2 ^}" },
];

function Formula({ tex, style }: { tex: string; style: MathStyle }) {
  return <div data-part="math" dangerouslySetInnerHTML={{ __html: renderMath(tex, true, style) }} />;
}

export default function MathComparePage() {
  return (
    <ThemedArea buttons>
      <div data-part="math-compare">
        <p>
          <Link href="/">← Chọn sách</Link>
        </p>
        <h1>So hai cách hiển thị công thức</h1>
        <p>
          Lưu ý: ở cột A, mẫu gạch bỏ, đóng khung và đường kẻ bảng <strong>bị thiếu nét</strong>.
          Trong bài thật, công cụ dừng và báo lỗi thay vì hiện thiếu như vậy. Mẫu biến đổi nhiều
          dòng và hệ phương trình ở cột A cũng căn cột khác cột B.
        </p>
        {SAMPLES.map((sample) => (
          <section key={sample.name}>
            <h3>{sample.name}</h3>
            <div data-part="pair">
              <div>
                <strong>A. MathML, STIX Two Math</strong>
                <Formula tex={sample.tex} style="mathml" />
              </div>
              <div>
                <strong>B. HTML và phông KaTeX</strong>
                <Formula tex={sample.tex} style="katex-html" />
              </div>
            </div>
          </section>
        ))}
      </div>
    </ThemedArea>
  );
}
