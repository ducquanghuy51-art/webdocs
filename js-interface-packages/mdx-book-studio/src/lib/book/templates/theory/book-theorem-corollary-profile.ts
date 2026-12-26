// Hồ sơ 9 phần của "Hệ quả, Điều kiện & Phản ví dụ" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookTheoremCorollaryProfile: TemplateProfile<"book", "theorem-corollary-edge"> = {
  id: "theorem-corollary-edge",
  medium: "book",
  purposeVi: "Người đọc biết định lý cho suy ra điều gì, cần giả thiết nào và hỏng ra sao khi thiếu giả thiết.",
  rules: { pageBreak: "between-items" },
  fields: {
    statement: "Phát biểu định lý gốc; công thức chính đặt trong $$…$$.",
    corollaries: "Các hệ quả: mỗi mục một chuỗi, hoặc { title, detail }.",
    conditions: "Giả thiết bắt buộc để định lý và hệ quả đúng.",
    counterexample: "Một trường hợp cụ thể vi phạm giả thiết làm kết luận sai.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    statement: { characters: { min: 20, ideal: 120, max: 300 } },
    corollaries: { items: { min: 1, ideal: 2, max: 4 }, characters: { min: 10, ideal: 80, max: 110 } },
    conditions: { items: { min: 0, ideal: 2, max: 3 }, characters: { min: 0, ideal: 60, max: 100 } },
    counterexample: { characters: { min: 0, ideal: 80, max: 120 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 4 hệ quả thì tách mục. Công thức đứng riêng tự thu cỡ theo cột." },
  focalPoint: { field: "statement", reasonVi: "Định lý gốc có nền nhấn; hệ quả và phản ví dụ đứng sau nó." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "he-qua-am-gm",
      title: "Hai bài toán cực trị từ AM–GM",
      statement: "Với mọi $a, b \\ge 0$: $$a + b \\ge 2\\sqrt{ab},$$ đẳng thức xảy ra khi và chỉ khi $a = b$.",
      conditions: ["$a$ và $b$ đều không âm."],
      corollaries: [
        { title: "Tích không đổi", detail: "Nếu $ab = P$ thì tổng $a + b$ nhỏ nhất bằng $2\\sqrt{P}$, đạt khi $a = b = \\sqrt{P}$." },
        { title: "Tổng không đổi", detail: "Nếu $a + b = S$ thì tích $ab$ lớn nhất bằng $\\dfrac{S^2}{4}$, đạt khi $a = b = \\dfrac{S}{2}$." },
      ],
      counterexample: "Với $a = -4$, $b = -1$ ta có $a + b = -5 < 4 = 2\\sqrt{ab}$.",
    },
    shortest: {
      anchorId: "he-qua-tong-ba-goc",
      title: "Tổng góc",
      statement: "Tổng ba góc của tam giác là $180^\\circ$.",
      corollaries: ["Mỗi góc tam giác đều là $60^\\circ$."],
    },
    longest: {
      anchorId: "he-qua-dinh-ly-lagrange",
      eyebrow: "Định lý 3.2 · Đại số trừu tượng",
      title: "Định lý Lagrange về cấp của nhóm con trong nhóm hữu hạn",
      subtitle: "Từ một phép đếm các lớp kề đến định lý Fermat nhỏ quen thuộc trong số học đồng dư",
      statement:
        "Cho $G$ là một nhóm hữu hạn và $H$ là một nhóm con của $G$. Khi đó cấp của $H$ là ước của cấp của $G$, và số lớp kề trái của $H$ trong $G$, gọi là chỉ số $[G : H]$, thoả mãn đẳng thức $$|G| = [G : H] \\cdot |H|.$$ Chứng minh dựa trên việc các lớp kề trái rời nhau, phủ kín $G$ và có cùng số phần tử với $H$ đã cho.",
      conditions: [
        "$G$ phải hữu hạn thì phép chia cấp mới có nghĩa.",
        "$H$ phải là nhóm con: một tập con bất kì của $G$ không nhất thiết có số phần tử là ước của $|G|$.",
        "Chiều ngược lại không được định lý khẳng định.",
      ],
      corollaries: [
        { title: "Cấp của phần tử", detail: "Cấp của mỗi phần tử $a \\in G$ là ước của $|G|$, vì cấp đó chính bằng số phần tử của nhóm con cyclic sinh bởi $a$." },
        { title: "Luỹ thừa bậc bằng cấp nhóm", detail: "Với mọi $a \\in G$ ta có $a^{|G|} = e$, trong đó $e$ là phần tử đơn vị." },
        { title: "Nhóm cấp nguyên tố", detail: "Nếu $|G|$ là số nguyên tố thì $G$ là nhóm cyclic, sinh bởi một phần tử khác đơn vị bất kì." },
        {
          title: "Định lý Fermat nhỏ",
          detail: "Với số nguyên tố $p$ và số nguyên $a$ không chia hết cho $p$: $a^{p-1} \\equiv 1 \\pmod p$.",
        },
      ],
      counterexample:
        "Chiều ngược lại sai: nhóm thay phiên $A_4$ có cấp $12$ và $6$ là ước của $12$, nhưng $A_4$ không có nhóm con nào cấp $6$.",
      caption: "Với nhóm cyclic hữu hạn thì chiều ngược lại đúng.",
      highlights: ["Cần nhóm hữu hạn", "Chiều ngược lại không đúng"],
      footer: "Ký hiệu $|G|$ là cấp, tức số phần tử, của nhóm $G$.",
    },
  },
  docs: {
    jsx: `import { BookTheoremCorollarySection } from "mdx-books/lib";

<BookTheoremCorollarySection
  anchorId="he-qua-tong-ba-goc"
  title="Tổng ba góc của tam giác"
  statement="Tổng ba góc của một tam giác bằng $180^\\circ$."
  corollaries={["Hai góc nhọn của tam giác vuông phụ nhau."]}
/>`,
  },
};
