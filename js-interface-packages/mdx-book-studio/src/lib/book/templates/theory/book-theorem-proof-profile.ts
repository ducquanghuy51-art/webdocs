// Hồ sơ 9 phần của "Định lý & Chứng minh" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookTheoremProofProfile: TemplateProfile<"book", "theorem-proof"> = {
  id: "theorem-proof",
  medium: "book",
  purposeVi: "Người đọc phát biểu được định lý và đi lại được từng bước chứng minh.",
  rules: { pageBreak: "between-items" },
  fields: {
    statement: "Phát biểu định lý; công thức chính đặt trong $$…$$.",
    proofSteps: "Các bước chứng minh: mỗi bước một chuỗi, hoặc { title, latex, detail, emphasis }.",
    lead: "Ý tưởng hoặc phương pháp chứng minh, đứng trước bước đầu tiên.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    statement: { characters: { min: 20, ideal: 120, max: 320 } },
    lead: { characters: { min: 0, ideal: 90, max: 170 } },
    proofSteps: { items: { min: 1, ideal: 4, max: 8 }, characters: { min: 10, ideal: 80, max: 120 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 8 bước thì tách bổ đề ra mục riêng. Công thức của bước tự thu cỡ theo cột." },
  focalPoint: { field: "statement", reasonVi: "Phát biểu là phần duy nhất có nền nhấn; chứng minh đọc theo thứ tự bên dưới." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "dinh-ly-am-gm",
      title: "Bất đẳng thức AM–GM cho hai số",
      statement:
        "Với mọi số thực $a \\ge 0$ và $b \\ge 0$ ta có $$\\dfrac{a+b}{2} \\ge \\sqrt{ab}.$$ Đẳng thức xảy ra khi và chỉ khi $a = b$.",
      lead: "Xét hiệu hai vế và viết nó thành một bình phương.",
      proofSteps: [
        {
          latex: "\\dfrac{a+b}{2} - \\sqrt{ab} = \\dfrac{(\\sqrt{a} - \\sqrt{b})^2}{2}",
          detail: "Vì $a, b \\ge 0$ nên $\\sqrt{a}$, $\\sqrt{b}$ xác định và $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.",
        },
        { latex: "(\\sqrt{a} - \\sqrt{b})^2 \\ge 0", detail: "Bình phương của một số thực không âm." },
        { detail: "Vậy hiệu không âm; nó bằng $0$ khi và chỉ khi $\\sqrt{a} = \\sqrt{b}$, tức là $a = b$.", emphasis: true },
      ],
    },
    shortest: {
      anchorId: "dinh-ly-tong-hai-so-chan",
      title: "Tổng chẵn",
      statement: "Tổng hai số chẵn là số chẵn.",
      proofSteps: ["$2m + 2n = 2(m+n)$ chia hết cho $2$."],
    },
    longest: {
      anchorId: "dinh-ly-vo-han-so-nguyen-to",
      eyebrow: "Định lý 1.3 · Số học",
      title: "Định lý Euclid về sự vô hạn của tập hợp số nguyên tố",
      subtitle: "Một chứng minh phản chứng đã hơn hai nghìn năm tuổi và vẫn còn nguyên giá trị",
      statement:
        "Tập hợp các số nguyên tố là vô hạn: với bất kì danh sách hữu hạn gồm các số nguyên tố $p_1, p_2, \\ldots, p_n$ nào, luôn tồn tại một số nguyên tố không có mặt trong danh sách đó. Nói cách khác, không có số nguyên tố lớn nhất, và việc liệt kê các số nguyên tố không bao giờ có thể kết thúc.",
      lead: "Ta giả sử điều ngược lại rồi dựng một số tự nhiên mà không số nguyên tố nào trong danh sách giả định có thể chia hết, từ đó dẫn tới mâu thuẫn.",
      proofSteps: [
        { title: "Giả sử phản chứng", detail: "Chỉ có hữu hạn số nguyên tố, gồm đúng $p_1, p_2, \\ldots, p_n$." },
        { title: "Dựng số mới", latex: "N = p_1 p_2 \\cdots p_n + 1" },
        { detail: "Vì $N > 1$ nên $N$ có ít nhất một ước nguyên tố $q$." },
        { detail: "Theo giả sử, $q$ nằm trong danh sách, tức là $q = p_i$ với một chỉ số $i$ nào đó." },
        { detail: "Khi đó $q$ chia hết tích $p_1 p_2 \\cdots p_n$, đồng thời $q$ chia hết $N$." },
        { detail: "Suy ra $q$ chia hết hiệu của hai số ấy.", latex: "q \\mid N - p_1 p_2 \\cdots p_n = 1" },
        {
          title: "Kết luận",
          detail:
            "Không số nguyên tố nào chia hết $1$. Mâu thuẫn này chứng tỏ giả sử ban đầu sai, nên có vô hạn số nguyên tố.",
          emphasis: true,
        },
      ],
      caption: "Số $N$ không nhất thiết là số nguyên tố: $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 59 \\cdot 509$.",
      highlights: ["Phản chứng", "Ước nguyên tố của số lớn hơn $1$ luôn tồn tại"],
      footer: "Tham khảo: Euclid, Cơ sở, quyển IX, mệnh đề 20.",
    },
  },
  docs: {
    jsx: `import { BookTheoremProofSection } from "mdx-books/lib";

<BookTheoremProofSection
  anchorId="dinh-ly-tong-hai-so-chan"
  title="Tổng hai số chẵn"
  statement="Tổng hai số chẵn là số chẵn."
  proofSteps={["Viết hai số là $2m$ và $2n$ với $m, n$ nguyên.", "$2m + 2n = 2(m+n)$ chia hết cho $2$."]}
/>`,
  },
};
