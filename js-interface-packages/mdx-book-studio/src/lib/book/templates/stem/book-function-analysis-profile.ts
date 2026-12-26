// Hồ sơ 9 phần của "Khảo sát hàm số" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookFunctionAnalysisProfile: TemplateProfile<"book", "function-analysis"> = {
  id: "function-analysis",
  medium: "book",
  purposeVi: "Người đọc đọc được chiều biến thiên và cực trị của hàm số từ bảng biến thiên.",
  rules: { pageBreak: "keep-together" },
  fields: {
    formulaLatex: "Công thức của hàm số (LaTeX không có dấu $).",
    variationTable: "Dữ liệu bảng biến thiên: các mốc x, dấu đạo hàm và giá trị của hàm số.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; bảng biến thiên nhận tối đa 8 mốc và co theo bề rộng cột.",
  },
  focalPoint: { field: "variationTable", reasonVi: "Bảng biến thiên là kết quả của cả phép khảo sát; công thức chỉ là đầu vào." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "khao-sat-ham-bac-ba",
      title: "Khảo sát hàm số bậc ba",
      subtitle: "Chiều biến thiên và cực trị trên $\\mathbb{R}$",
      formulaLatex: "y = x^3 - 3x + 2",
      variationTable: {
        xValues: ["-∞", "-1", "1", "+∞"],
        derivativeSigns: ["+", "0", "-", "0", "+"],
        yValues: ["-∞", "4", "0", "+∞"],
      },
      caption: "Đạo hàm $y' = 3x^2 - 3$ đổi dấu khi đi qua $x = -1$ và $x = 1$.",
      highlights: ["Cực đại tại $(-1;\\,4)$", "Cực tiểu tại $(1;\\,0)$"],
    },
    shortest: {
      anchorId: "khao-sat-parabol",
      title: "Parabol",
      formulaLatex: "y = x^2",
      variationTable: { xValues: ["-∞", "0", "+∞"], derivativeSigns: ["-", "0", "+"], yValues: ["+∞", "0", "+∞"] },
    },
    longest: {
      anchorId: "khao-sat-ham-phan-thuc",
      eyebrow: "Ví dụ 4.3 · Giải tích 12",
      title: "Khảo sát hàm số phân thức bậc hai trên bậc nhất",
      subtitle: "Hai cực trị, một tiệm cận đứng và một tiệm cận xiên của đồ thị hàm số",
      formulaLatex: "y = \\dfrac{x^2 - x + 1}{x - 1} = x + \\dfrac{1}{x - 1}",
      variationTable: {
        xValues: ["-∞", "0", "1", "2", "+∞"],
        derivativeSigns: ["+", "0", "-", "||", "-", "0", "+"],
        yValues: ["-∞", "-1", "-∞ || +∞", "3", "+∞"],
      },
      caption: "Giá trị cực đại $-1$ nhỏ hơn giá trị cực tiểu $3$: cực trị chỉ so sánh với các điểm lân cận.",
      highlights: [
        "Tập xác định $\\mathbb{R} \\setminus \\{1\\}$",
        "$y' = \\dfrac{x(x-2)}{(x-1)^2}$",
        "Tiệm cận đứng $x = 1$",
        "Tiệm cận xiên $y = x$",
      ],
      footer: "Tiệm cận xiên: $y - x \\to 0$ khi $x \\to \\pm\\infty$.",
    },
  },
  docs: {
    jsx: `import { BookFunctionAnalysisSection } from "mdx-books/lib";

<BookFunctionAnalysisSection
  anchorId="khao-sat-ham-bac-ba"
  title="Khảo sát hàm số bậc ba"
  formulaLatex="y = x^3 - 3x + 2"
  variationTable={{
    xValues: ["-∞", "-1", "1", "+∞"],
    derivativeSigns: ["+", "0", "-", "0", "+"],
    yValues: ["-∞", "4", "0", "+∞"],
  }}
/>`,
  },
};
