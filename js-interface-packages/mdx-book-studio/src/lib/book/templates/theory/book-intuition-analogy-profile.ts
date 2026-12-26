// Hồ sơ 9 phần của "Trực giác & Tương đồng" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookIntuitionAnalogyProfile: TemplateProfile<"book", "intuition-analogy"> = {
  id: "intuition-analogy",
  medium: "book",
  purposeVi: "Người đọc hiểu khái niệm mới nhờ một hình ảnh quen thuộc, rồi gọi đúng tên và công thức của nó.",
  rules: { pageBreak: "keep-together" },
  fields: {
    analogy: "Hình ảnh đời thường: một chuỗi, hoặc { title, detail }.",
    concept: "Khái niệm chính thức mà hình ảnh đó dẫn tới: một chuỗi, hoặc { title, detail }; công thức đặt trong $…$ hoặc $$…$$.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    analogy: { characters: { min: 10, ideal: 140, max: 240 } },
    concept: { characters: { min: 10, ideal: 120, max: 200 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai. Công thức đứng riêng tự thu cỡ theo cột, không dưới 0,75 cỡ chữ thân.",
  },
  focalPoint: { field: "concept", reasonVi: "Khái niệm là đích đến và là phần duy nhất có nền nhấn." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "truc-giac-van-toc-tuc-thoi",
      title: "Vận tốc tức thời",
      subtitle: "Từ đồng hồ tốc độ đến đạo hàm",
      analogy: {
        title: "Đồng hồ tốc độ trên xe",
        detail:
          "Vận tốc trung bình cho biết cả chuyến đi nhanh hay chậm. Kim đồng hồ tốc độ thì cho biết xe đang chạy nhanh bao nhiêu ngay lúc bạn nhìn.",
      },
      concept: {
        title: "Đạo hàm của quãng đường",
        detail:
          "Vật chuyển động thẳng theo một chiều, đi được quãng đường $s(t)$. Vận tốc tức thời tại thời điểm $t_0$ là $$\\begin{aligned} v(t_0) &= \\lim_{h \\to 0} \\dfrac{s(t_0 + h) - s(t_0)}{h} \\\\ &= s'(t_0). \\end{aligned}$$",
      },
    },
    shortest: {
      anchorId: "truc-giac-dong-dien",
      title: "Dòng điện",
      analogy: "Như nước chảy trong ống.",
      concept: "Dòng điện tích chuyển có hướng.",
    },
    longest: {
      anchorId: "truc-giac-quy-nap-toan-hoc",
      eyebrow: "Trực giác · Phương pháp chứng minh",
      title: "Nguyên lí quy nạp toán học và hàng quân domino",
      subtitle: "Vì sao chỉ hai bước kiểm tra hữu hạn đã đủ để kết luận cho vô hạn số tự nhiên",
      analogy: {
        title: "Hàng quân domino dài vô tận",
        detail:
          "Xếp các quân domino thành một hàng dài không có điểm cuối. Nếu quân đầu tiên bị đẩy đổ, và cứ mỗi quân đổ lại chắc chắn làm quân ngay sau nó đổ theo, thì không quân nào đứng lại được, dù nó ở xa đến đâu.",
      },
      concept: {
        title: "Nguyên lí quy nạp",
        detail:
          "Cho mệnh đề $P(n)$ và số tự nhiên $n_0$. Giả sử $P(n_0)$ đúng, và với mọi $k \\ge n_0$, từ $P(k)$ đúng suy ra được $P(k+1)$ đúng. Khi đó $$P(n) \\text{ đúng với mọi } n \\ge n_0.$$ Bước thứ nhất là quân đầu tiên, bước thứ hai là khoảng cách giữa hai quân.",
      },
      caption: "Thiếu một trong hai bước thì kết luận không còn đúng.",
      highlights: ["Bước cơ sở: kiểm tra $P(n_0)$", "Bước quy nạp: từ $k$ sang $k + 1$"],
      footer: "Hình ảnh domino chỉ để gợi ý; chứng minh dựa trên tính chất của tập số tự nhiên.",
    },
  },
  docs: {
    jsx: `import { BookIntuitionAnalogySection } from "mdx-books/lib";

<BookIntuitionAnalogySection
  anchorId="truc-giac-dong-dien"
  title="Dòng điện"
  analogy="Như nước chảy trong ống."
  concept="Dòng điện là dòng các điện tích dịch chuyển có hướng."
/>`,
  },
};
