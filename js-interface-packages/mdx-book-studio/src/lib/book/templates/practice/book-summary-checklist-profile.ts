// Hồ sơ 9 phần của "Tổng kết và checklist" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookSummaryChecklistProfile: TemplateProfile<"book", "summary-checklist"> = {
  id: "summary-checklist",
  medium: "book",
  purposeVi: "Người đọc tự kiểm được mình đã nắm những điều cốt lõi nào của chương.",
  rules: { pageBreak: "between-items" },
  fields: { checklist: "Các điều cần nắm, mỗi mục một việc kiểm được." },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    checklist: { items: { min: 2, ideal: 4, max: 8 }, characters: { min: 8, ideal: 70, max: 160 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 8 mục thì hiện thông báo; gộp các ý gần nhau." },
  focalPoint: { field: "checklist", reasonVi: "Danh sách là nội dung duy nhất; dấu kiểm dẫn mắt theo từng mục." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "tong-ket-tim-kiem-nhi-phan",
      title: "Trước khi rời chương tìm kiếm nhị phân",
      checklist: [
        "Nêu được điều kiện áp dụng: dãy đã sắp xếp theo đúng tiêu chí đang tìm",
        "Viết được bất biến của khoảng tìm kiếm trước khi viết vòng lặp",
        "Chứng minh được vòng lặp dừng vì độ dài khoảng giảm ngặt",
        "Kiểm được các trường hợp biên: mảng rỗng, một phần tử, không có đáp án",
      ],
    },
    shortest: { anchorId: "ghi-nho-phan-so", title: "Ghi nhớ", checklist: ["Mẫu số khác $0$ nhé", "Rút gọn kết quả"] },
    longest: {
      anchorId: "tong-ket-dao-ham",
      eyebrow: "Tổng kết chương 5",
      title: "Những điều phải làm được sau chương về đạo hàm",
      subtitle: "Đánh dấu từng mục; mục nào còn lưỡng lự thì mở lại đúng bài tương ứng để ôn lại",
      checklist: [
        "Phát biểu được định nghĩa đạo hàm tại một điểm bằng giới hạn của tỉ số giữa số gia hàm số và số gia biến số",
        "Viết được phương trình tiếp tuyến $y = f'(x_0)(x - x_0) + f(x_0)$",
        "Tính được đạo hàm của tổng, hiệu, tích và thương hai hàm số",
        "Áp dụng được quy tắc đạo hàm của hàm hợp cho nhiều lớp hàm lồng nhau",
        "Xét được tính đơn điệu của hàm số qua dấu của đạo hàm trên từng khoảng",
        "Phân biệt được điểm cực trị với điểm chỉ làm đạo hàm bằng không",
        { title: "Bài toán thực tế", detail: "Mô hình hoá được bài toán tốc độ biến thiên và tối ưu bằng đạo hàm, rồi đối chiếu kết quả với điều kiện và đơn vị đo mà đề bài đã đặt ra.", emphasis: true },
      ],
      caption: "$f'(x_0) = 0$ chưa đủ để kết luận có cực trị: xét $y = x^3$ tại $x_0 = 0$.",
      highlights: ["Ôn lại sau một tuần"],
      footer: "Danh sách này không thay cho bài tập cuối chương.",
    },
  },
  docs: {
    jsx: `import { BookSummaryChecklistSection } from "mdx-books/lib";

<BookSummaryChecklistSection
  anchorId="ghi-nho-phan-so"
  title="Ghi nhớ"
  checklist={["Mẫu số khác $0$ nhé", "Rút gọn kết quả"]}
/>`,
  },
};
