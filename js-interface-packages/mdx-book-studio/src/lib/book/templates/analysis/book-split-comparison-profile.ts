// Hồ sơ 9 phần của "So sánh đối chiếu" ở sách. Không chứa JSX để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookSplitComparisonProfile: TemplateProfile<"book", "split-comparison"> = {
  id: "split-comparison",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc phân biệt được hai phương án theo từng tiêu chí cùng loại.",
  fields: {
    left: "Phương án thứ nhất: tên, hoặc { title, detail } khi cần một câu giới thiệu.",
    right: "Phương án thứ hai, viết cùng dạng với left.",
    rows: "Mỗi dòng một tiêu chí: criterion, điều đúng với left và điều đúng với right.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 92 } },
    left: { characters: { min: 2, ideal: 60, max: 110 } },
    right: { characters: { min: 2, ideal: 60, max: 110 } },
    rows: { items: { min: 1, ideal: 4, max: 8 }, characters: { min: 4, ideal: 40, max: 80 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; hãy tách thành hai bảng. Cột hẹp dưới 30em thì mỗi tiêu chí xếp dọc.",
  },
  focalPoint: { field: "rows", reasonVi: "Các dòng đối chiếu là nội dung chính; chỉ tên hai phương án có nét nhấn bên dưới." },
  layout: "comparison",
  samples: {
    typical: {
      anchorId: "so-sanh-bfs-dfs",
      title: "Hai cách duyệt đồ thị",
      subtitle: "Cùng thăm mọi đỉnh tới được, khác thứ tự thăm",
      left: { title: "Duyệt theo chiều rộng (BFS)", detail: "Thăm hết các đỉnh cách $s$ đúng $k$ cạnh rồi mới sang $k + 1$." },
      right: { title: "Duyệt theo chiều sâu (DFS)", detail: "Đi theo một nhánh tới khi hết đường rồi mới quay lui." },
      rows: [
        { criterion: "Cấu trúc hỗ trợ", left: "Hàng đợi (vào trước, ra trước)", right: "Ngăn xếp hoặc đệ quy (vào sau, ra trước)" },
        { criterion: "Đường đi ít cạnh nhất", left: "Tìm được trên đồ thị không trọng số", right: "Không bảo đảm" },
        { criterion: "Thời gian (danh sách kề)", left: "$O(V + E)$", right: "$O(V + E)$" },
        { criterion: "Bộ nhớ phụ", left: "$O(V)$", right: "$O(V)$" },
      ],
    },
    shortest: {
      anchorId: "so-sanh-hang-doi-ngan-xep",
      title: "BFS, DFS",
      left: "BFS",
      right: "DFS",
      rows: [{ criterion: "Dùng", left: "Hàng đợi", right: "Ngăn xếp" }],
    },
    longest: {
      anchorId: "so-sanh-nguyen-phan-giam-phan",
      eyebrow: "Sinh học tế bào · Bảng đối chiếu",
      title: "Nguyên phân và giảm phân ở sinh vật lưỡng bội",
      subtitle: "Hai kiểu phân bào cùng nhân đôi nhiễm sắc thể một lần nhưng cho kết quả khác nhau",
      left: { title: "Nguyên phân", detail: "Phân bào giữ nguyên bộ nhiễm sắc thể, diễn ra ở tế bào sinh dưỡng và tế bào sinh dục sơ khai." },
      right: { title: "Giảm phân", detail: "Phân bào giảm một nửa số nhiễm sắc thể, chỉ diễn ra ở tế bào sinh dục vào giai đoạn chín." },
      rows: [
        { criterion: "Số lần nhân đôi nhiễm sắc thể", left: "Một lần, ở kì trung gian trước khi phân bào", right: "Một lần, ở kì trung gian trước giảm phân I" },
        { criterion: "Số lần phân bào", left: "Một lần", right: "Hai lần liên tiếp: giảm phân I và giảm phân II" },
        { criterion: "Tiếp hợp và trao đổi chéo", left: "Thường không xảy ra", right: "Xảy ra ở kì đầu I, giữa các crômatit khác nguồn của cặp tương đồng" },
        { criterion: "Thứ được tách ở kì sau", left: "Các crômatit chị em", right: "Kì sau I tách cặp tương đồng; kì sau II tách các crômatit chị em" },
        { criterion: "Số tế bào con từ một tế bào mẹ", left: "Hai tế bào", right: "Bốn tế bào" },
        { criterion: "Bộ nhiễm sắc thể của tế bào con", left: "$2n$, giống tế bào mẹ", right: "$n$, giảm đi một nửa" },
        { criterion: "Ý nghĩa đối với cơ thể", left: "Giúp cơ thể lớn lên, thay tế bào già và tái sinh", right: "Tạo giao tử và làm tăng biến dị tổ hợp" },
      ],
      caption: "Ở động vật cái, một tế bào sinh trứng giảm phân chỉ cho **một** trứng và các thể cực.",
      highlights: ["Thụ tinh khôi phục bộ $2n$", "Giảm phân là cơ sở của biến dị tổ hợp"],
      footer: "Kí hiệu $n$ là số nhiễm sắc thể trong bộ đơn bội.",
    },
  },
  docs: {
    jsx: `import { BookSplitComparisonSection } from "mdx-books/lib";

<BookSplitComparisonSection
  anchorId="so-sanh-bfs-dfs"
  title="Hai cách duyệt đồ thị"
  left="BFS"
  right="DFS"
  rows={[{ criterion: "Cấu trúc hỗ trợ", left: "Hàng đợi", right: "Ngăn xếp" }]}
/>`,
  },
};
