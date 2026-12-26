// Hồ sơ 9 phần của "Bảng vết thuật toán" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookAlgorithmTraceProfile: TemplateProfile<"book", "algorithm-trace"> = {
  id: "algorithm-trace",
  medium: "book",
  purposeVi: "Người đọc chạy tay được thuật toán và thấy biến nào đổi ở mỗi bước.",
  rules: { pageBreak: "between-items" },
  fields: {
    traceTable: "Bảng vết: tên cột và giá trị từng bước.",
    lead: "Đầu vào và quy tắc của mỗi bước.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
    lead: { characters: { min: 0, ideal: 70, max: 140 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; dòng mã dài cuộn ngang trên màn hình và xuống dòng khi in.",
  },
  focalPoint: { field: "traceTable", reasonVi: "Bảng vết là nơi người đọc theo từng bước; mã và độ phức tạp đứng quanh nó." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "vet-tim-kiem-nhi-phan",
      title: "Tìm kiếm nhị phân",
      subtitle: "Tìm $x = 31$ trong mảng đã sắp xếp",
      caption: "Bất biến: nếu $x$ có trong mảng thì $x$ nằm trong đoạn $a[lo..hi]$.",
      highlights: ["Thời gian $O(\\log n)$", "Bộ nhớ phụ $O(1)$"],
      lead: "$a = [2, 5, 8, 12, 16, 24, 31, 40]$, chỉ số từ 0. Mỗi bước lấy $m = \\lfloor (lo + hi)/2 \\rfloor$.",
      traceTable: {
        columns: ["lo", "mid", "hi", "a[mid]"],
        steps: [
          { step: 1, values: { lo: 0, mid: 3, hi: 7, "a[mid]": 12 } },
          { step: 2, values: { lo: 4, mid: 5, hi: 7, "a[mid]": 24 } },
          { step: 3, values: { lo: 6, mid: 6, hi: 7, "a[mid]": 31 } },
        ],
      },
    },
    shortest: {
      anchorId: "vet-cong-don",
      title: "Cộng dồn",
      traceTable: { columns: ["s"], steps: [{ step: 1, values: { s: 3 } }, { step: 2, values: { s: 4 } }] },
    },
    longest: {
      anchorId: "vet-thuat-toan-euclid",
      eyebrow: "Mục 2.3 · Số học và thuật toán",
      title: "Thuật toán Euclid tìm ước chung lớn nhất của hai số",
      subtitle: "Chạy tay với hai số 1071 và 462 cho tới khi phép chia có số dư bằng không",
      lead: "Mỗi bước thay cặp $(a, b)$ bằng cặp $(b, r)$ với $r = a \\bmod b$. Lặp lại cho tới khi $r = 0$; khi đó số chia của bước cuối cùng chính là ước chung cần tìm.",
      traceTable: {
        columns: ["a", "b", "r"],
        steps: [
          { step: 1, values: { a: 1071, b: 462, r: 147 } },
          { step: 2, values: { a: 462, b: 147, r: 21 } },
          { step: 3, values: { a: 147, b: 21, r: 0 } },
        ],
      },
      caption: "Ở bước 3 số dư bằng không nên $\\gcd(1071, 462) = 21$. Bất biến: $\\gcd(a, b) = \\gcd(b, a \\bmod b)$.",
      highlights: ["Thời gian $O(\\log \\min(a, b))$", "Bộ nhớ phụ $O(1)$", "Luôn dừng sau hữu hạn bước"],
      footer: "Định lý Lamé: số bước không quá 5 lần số chữ số thập phân của số nhỏ hơn.",
    },
  },
  docs: {
    jsx: `import { BookAlgorithmTraceSection } from "mdx-books/lib";

<BookAlgorithmTraceSection
  anchorId="vet-cong-don"
  title="Cộng dồn"
  traceTable={{ columns: ["s"], steps: [{ step: 1, values: { s: 3 } }, { step: 2, values: { s: 4 } }] }}
/>`,
  },
};
