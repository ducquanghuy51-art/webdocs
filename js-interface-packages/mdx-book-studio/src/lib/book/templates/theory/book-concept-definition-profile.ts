// Hồ sơ 9 phần của "Định nghĩa khái niệm" ở sách (mẫu vàng). Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookConceptDefinitionProfile: TemplateProfile<"book", "concept-definition"> = {
  id: "concept-definition",
  medium: "book",
  purposeVi: "Người đọc phát biểu lại được chính xác khái niệm và nhận ra công thức định nghĩa nó.",
  rules: { pageBreak: "keep-together" },
  fields: {
    statement: "Phát biểu định nghĩa trọn vẹn: điều kiện, rồi tên khái niệm đặt trong ==…==.",
    formulaLatex: "Công thức định nghĩa (LaTeX không có dấu $), đứng riêng và canh giữa.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    statement: { characters: { min: 20, ideal: 180, max: 420 } },
  },
  overflow: {
    strategy: "error",
    noteVi:
      "Quá sức chứa thì hiện thông báo nêu trường sai. Công thức rộng tự thu cỡ theo cột, không dưới 0,75 cỡ chữ thân; rộng hơn nữa thì tách dòng bằng aligned.",
  },
  focalPoint: {
    field: "formulaLatex",
    reasonVi: "Công thức là phần duy nhất có nền nhấn; không có công thức thì phát biểu tự đứng giữa trang.",
  },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "dinh-nghia-dao-ham",
      eyebrow: "Định nghĩa 2.1",
      title: "Đạo hàm tại một điểm",
      subtitle: "Tốc độ biến thiên tức thời của hàm số",
      statement:
        "Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và điểm $x_0 \\in (a; b)$. Nếu tỉ số giữa số gia của hàm số và số gia của biến số có giới hạn hữu hạn khi $x \\to x_0$ thì giới hạn đó được gọi là ==đạo hàm== của $f$ tại $x_0$, kí hiệu $f'(x_0)$.",
      formulaLatex: "f'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}",
      caption: "Về hình học, $f'(x_0)$ là hệ số góc của tiếp tuyến với đồ thị hàm số tại điểm $M\\big(x_0; f(x_0)\\big)$.",
      highlights: ["Giới hạn phải hữu hạn", "Đạo hàm tại một điểm là một số"],
    },
    shortest: {
      anchorId: "dinh-nghia-so-nguyen-to",
      title: "Số nguyên tố",
      statement: "Số tự nhiên lớn hơn $1$ chỉ có hai ước là $1$ và chính nó.",
    },
    longest: {
      anchorId: "dinh-nghia-phan-phoi-chuan",
      eyebrow: "Định nghĩa 6.4 · Xác suất và thống kê",
      title: "Phân phối chuẩn của một biến ngẫu nhiên liên tục",
      subtitle: "Mô hình đường cong hình chuông của sai số đo và nhiều đại lượng trong tự nhiên",
      statement:
        "Cho hai số thực $\\mu$ và $\\sigma > 0$. Biến ngẫu nhiên liên tục $X$ được gọi là có ==phân phối chuẩn== với kỳ vọng $\\mu$ và độ lệch chuẩn $\\sigma$, kí hiệu $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, nếu hàm mật độ xác suất của nó xác định với mọi số thực $x$ theo công thức dưới đây. Đồ thị của hàm mật độ nhận đường thẳng $x = \\mu$ làm trục đối xứng và đạt giá trị lớn nhất tại đó; diện tích phần nằm dưới toàn bộ đường cong luôn bằng $1$.",
      formulaLatex:
        "\\begin{gathered} f(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right) \\\\ x \\in \\mathbb{R} \\end{gathered}",
      caption:
        "Khi $\\mu = 0$ và $\\sigma = 1$ ta có phân phối chuẩn tắc. Mọi phân phối chuẩn đưa được về chuẩn tắc bằng phép đổi biến $Z = (X - \\mu)/\\sigma$.",
      highlights: [
        "Khoảng $\\mu \\pm \\sigma$ chứa khoảng 68,3% xác suất",
        "Khoảng $\\mu \\pm 2\\sigma$ chứa khoảng 95,4% xác suất",
      ],
      footer: "Ký hiệu theo ISO 80000-2: tham số thứ hai của $\\mathcal{N}$ là phương sai.",
    },
  },
  docs: {
    jsx: `import { BookConceptDefinitionSection } from "mdx-books/lib";

<BookConceptDefinitionSection
  anchorId="dinh-nghia-dao-ham"
  eyebrow="Định nghĩa 2.1"
  title="Đạo hàm tại một điểm"
  statement="Cho hàm số $y = f(x)$ xác định trên $(a; b)$ và $x_0 \\in (a; b)$. Giới hạn hữu hạn sau đây là ==đạo hàm== của $f$ tại $x_0$."
  formulaLatex={String.raw\`f'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}\`}
/>`,
  },
};
