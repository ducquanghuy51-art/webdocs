// Hồ sơ 9 phần của "Biến đổi từng bước" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookStepDerivationProfile: TemplateProfile<"book", "step-derivation"> = {
  id: "step-derivation",
  medium: "book",
  purposeVi: "Người đọc tự đi lại được chuỗi biến đổi và biết mỗi bước dựa vào đâu.",
  rules: { pageBreak: "between-items" },
  fields: {
    steps: "Các bước theo thứ tự; mỗi bước có lời giải thích, công thức (LaTeX không có dấu $) hoặc cả hai.",
    conclusion: "Kết quả thu được sau bước cuối.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    steps: { items: { min: 2, ideal: 4, max: 8 }, characters: { min: 0, ideal: 70, max: 180 } },
    conclusion: { characters: { min: 0, ideal: 80, max: 200 } },
  },
  overflow: { strategy: "error", noteVi: "Quá sức chứa thì hiện thông báo; chuỗi dài hơn thì tách thành hai mục." },
  focalPoint: { field: "conclusion", reasonVi: "Kết luận là dải duy nhất có nền nhấn, đứng ở cuối chuỗi bước." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "cong-thuc-nghiem-bac-hai",
      title: "Công thức nghiệm của phương trình bậc hai",
      subtitle: "Biến vế trái thành bình phương đúng, với $a \\ne 0$",
      steps: [
        { title: "Chia hai vế cho $a$", latex: "x^2 + \\dfrac{b}{a}x = -\\dfrac{c}{a}" },
        {
          title: "Thêm $\\left(\\dfrac{b}{2a}\\right)^2$ vào hai vế",
          latex: "\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}",
        },
        {
          title: "Khai căn khi $\\Delta \\ge 0$",
          latex: "x + \\dfrac{b}{2a} = \\pm\\dfrac{\\sqrt{\\Delta}}{2a}",
        },
      ],
      conclusion: "Khi $\\Delta \\ge 0$, phương trình có nghiệm $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$.",
      caption: "Kí hiệu $\\Delta = b^2 - 4ac$. Nếu $\\Delta < 0$ thì vế trái không âm còn vế phải âm, nên phương trình không có nghiệm thực.",
    },
    shortest: {
      anchorId: "khai-trien-binh-phuong",
      title: "Khai triển",
      steps: [{ latex: "(a+b)^2 = (a+b)(a+b)" }, { latex: "(a+b)^2 = a^2 + 2ab + b^2" }],
    },
    longest: {
      anchorId: "tong-cap-so-nhan",
      eyebrow: "Dãy số · Cấp số nhân",
      title: "Công thức tổng n số hạng đầu của một cấp số nhân",
      subtitle: "Nhân tổng với công bội rồi trừ từng vế để các số hạng ở giữa triệt tiêu lẫn nhau",
      steps: [
        {
          detail:
            "Xét cấp số nhân có số hạng đầu $u_1$ và công bội $q$. Gọi tổng của $n$ số hạng đầu tiên là $S_n$, trong đó mỗi số hạng sau bằng số hạng đứng ngay trước nó nhân với công bội của cấp số đã cho.",
        },
        { title: "Viết tổng", latex: "S_n = u_1 + u_1 q + u_1 q^2 + \\cdots + u_1 q^{n-1}" },
        { title: "Nhân hai vế với công bội", latex: "q S_n = u_1 q + u_1 q^2 + \\cdots + u_1 q^{n}" },
        { title: "Trừ từng vế", detail: "Các số hạng từ $u_1 q$ đến $u_1 q^{n-1}$ xuất hiện ở cả hai tổng nên triệt tiêu." },
        { latex: "S_n - q S_n = u_1 - u_1 q^{n}" },
        { title: "Đặt nhân tử chung", latex: "(1 - q) S_n = u_1 (1 - q^{n})" },
        { title: "Chia cho $1 - q$", detail: "Phép chia hợp lệ khi $q \\ne 1$.", latex: "S_n = \\dfrac{u_1(1 - q^n)}{1 - q}" },
        { title: "Trường hợp $q = 1$", detail: "Mọi số hạng đều bằng $u_1$ nên $S_n = n u_1$." },
      ],
      conclusion:
        "Với mọi số nguyên dương $n$: nếu công bội khác $1$ thì tổng bằng $\\dfrac{u_1(1-q^n)}{1-q}$; nếu công bội bằng $1$ thì mọi số hạng như nhau và tổng đơn giản bằng tích của số hạng đầu với số số hạng được cộng.",
      caption: "Khi $|q| < 1$ và $n \\to \\infty$ thì $q^n \\to 0$, tổng tiến tới $\\dfrac{u_1}{1-q}$.",
      highlights: ["Luôn xét riêng $q = 1$"],
      footer: "Kiểm tra nhanh: $1 + 2 + 4 + 8 = 15 = 2^4 - 1$.",
    },
  },
  docs: {
    jsx: `import { BookStepDerivationSection } from "mdx-books/lib";

<BookStepDerivationSection
  anchorId="khai-trien-binh-phuong"
  title="Khai triển"
  steps={[{ latex: "(a+b)^2 = (a+b)(a+b)" }, { latex: "(a+b)^2 = a^2 + 2ab + b^2" }]}
/>`,
  },
};
