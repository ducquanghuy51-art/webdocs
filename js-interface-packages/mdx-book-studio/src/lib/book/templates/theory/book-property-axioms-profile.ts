// Hồ sơ 9 phần của "Hệ tiên đề & Tính chất" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookPropertyAxiomsProfile: TemplateProfile<"book", "property-axioms"> = {
  id: "property-axioms",
  medium: "book",
  purposeVi: "Người đọc liệt kê được đủ các tiên đề của một hệ và viết đúng từng công thức.",
  rules: { pageBreak: "between-items" },
  fields: {
    axioms: "Mỗi tiên đề hoặc tính chất: { title hoặc detail, latex }; công thức không có dấu $.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    axioms: { items: { min: 2, ideal: 3, max: 8 }, characters: { min: 3, ideal: 50, max: 110 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 8 mục thì chia thành hai nhóm tiên đề. Công thức rộng tự thu cỡ theo cột." },
  focalPoint: { field: "axioms", reasonVi: "Danh sách đánh số là nội dung chính; công thức của mỗi mục đứng riêng." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "tien-de-kolmogorov",
      title: "Ba tiên đề xác suất Kolmogorov",
      subtitle: "Trên không gian $(\\Omega, \\mathcal{F})$ gồm tập kết quả và họ biến cố",
      axioms: [
        { title: "Không âm", latex: "P(A) \\ge 0", detail: "Với mọi biến cố $A \\in \\mathcal{F}$." },
        { title: "Chuẩn hoá", latex: "P(\\Omega) = 1", detail: "Biến cố chắc chắn có xác suất bằng $1$." },
        {
          title: "Cộng tính đếm được",
          latex: "P\\Big(\\bigcup_{i=1}^{\\infty} A_i\\Big) = \\sum_{i=1}^{\\infty} P(A_i)",
          detail: "Khi các biến cố $A_i$ đôi một xung khắc.",
        },
      ],
    },
    shortest: {
      anchorId: "tinh-chat-luy-thua",
      title: "Luỹ thừa",
      axioms: [
        { title: "Tích", latex: "a^m a^n = a^{m+n}" },
        { title: "Bậc", latex: "(a^m)^n = a^{mn}" },
      ],
    },
    longest: {
      anchorId: "tien-de-khong-gian-vecto",
      eyebrow: "Định nghĩa 4.1 · Đại số tuyến tính",
      title: "Tám tiên đề của một không gian vectơ trên số thực",
      subtitle: "Áp dụng cho mọi vectơ $u, v, w \\in V$ và mọi số thực $\\alpha, \\beta$ xuất hiện trong tám đẳng thức dưới đây",
      axioms: [
        { title: "Giao hoán của phép cộng", latex: "u + v = v + u" },
        { title: "Kết hợp của phép cộng", latex: "(u + v) + w = u + (v + w)" },
        { title: "Có vectơ không", latex: "\\exists\\, 0 \\in V: \\; u + 0 = u", detail: "Vectơ $0$ dùng chung cho mọi $u$." },
        {
          title: "Có vectơ đối",
          latex: "\\forall u \\; \\exists\\, (-u) \\in V: \\; u + (-u) = 0",
          detail: "Nhờ tiên đề này mà phép trừ $u - v$ được định nghĩa là $u + (-v)$, và phương trình $u + x = v$ luôn có đúng một nghiệm là $v - u$.",
        },
        { title: "Phân phối đối với tổng vectơ", latex: "\\alpha(u + v) = \\alpha u + \\alpha v" },
        { title: "Phân phối đối với tổng số", latex: "(\\alpha + \\beta)u = \\alpha u + \\beta u" },
        { title: "Kết hợp với phép nhân số", latex: "\\alpha(\\beta u) = (\\alpha\\beta)u" },
        { title: "Phần tử đơn vị", latex: "1u = u", detail: "Số $1$ giữ nguyên mọi vectơ." },
      ],
      caption: "Hai phép toán cộng vectơ và nhân với số phải cho kết quả nằm trong $V$.",
      highlights: ["Bốn tiên đề cho phép cộng", "Bốn tiên đề cho phép nhân với số"],
      footer: "Thay số thực bằng một trường bất kì thì được không gian vectơ trên trường đó.",
    },
  },
  docs: {
    jsx: `import { BookPropertyAxiomsSection } from "mdx-books/lib";

<BookPropertyAxiomsSection
  anchorId="tinh-chat-luy-thua"
  title="Luỹ thừa số mũ tự nhiên"
  axioms={[
    { title: "Tích cùng cơ số", latex: "a^m a^n = a^{m+n}" },
    { title: "Luỹ thừa của luỹ thừa", latex: "(a^m)^n = a^{mn}" },
  ]}
/>`,
  },
};
