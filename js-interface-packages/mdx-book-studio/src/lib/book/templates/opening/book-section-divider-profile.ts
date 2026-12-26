// Hồ sơ 9 phần của "Phân tách chương mục" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookSectionDividerProfile: TemplateProfile<"book", "section-divider"> = {
  id: "section-divider",
  medium: "book",
  purposeVi: "Người đọc nhận ra đã sang một phần mới và phần này bàn chuyện gì.",
  rules: { pageBreak: "keep-together" },
  fields: {
    sectionNumber: "Số hiệu của phần, ví dụ 2, 3.1 hoặc IV.",
    lead: "Một đoạn ngắn nối phần trước với phần này.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    sectionNumber: { characters: { min: 1, ideal: 2, max: 5 } },
    lead: { characters: { min: 20, ideal: 140, max: 260 } },
  },
  overflow: { strategy: "error", noteVi: "Số hiệu dài hơn năm ký tự hay lời dẫn quá dài thì hiện thông báo; phần giải thích đưa vào thân bài." },
  focalPoint: { field: "sectionNumber", reasonVi: "Số hiệu lớn trên nền nhấn giúp lật nhanh vẫn tìm ra chỗ bắt đầu phần." },
  layout: "shell",
  samples: {
    typical: {
      anchorId: "phan-bat-bien",
      eyebrow: "Phần tiếp theo",
      title: "Bất biến vòng lặp",
      sectionNumber: "2",
      lead: "Ta chuyển từ việc chạy thử vài đầu vào sang một lập luận bảo đảm thuật toán đúng với mọi đầu vào.",
    },
    shortest: { anchorId: "phan-so-phuc", title: "Số phức", sectionNumber: "4" },
    longest: {
      anchorId: "phan-chuan-do",
      eyebrow: "Phần tiếp theo · Dung dịch và cân bằng ion",
      title: "Chuẩn độ acid yếu bằng base mạnh và chọn chất chỉ thị",
      subtitle: "Đọc đường cong chuẩn độ để biết vì sao điểm tương đương không nằm ở pH bằng 7",
      sectionNumber: "12.10",
      lead: "Ở phần trước, ta đã tính pH của dung dịch đệm. Phần này ghép các phép tính ấy thành cả đường cong chuẩn độ, từ lúc chưa thêm base đến khi dư base, rồi tính bước nhảy pH và chọn chất chỉ thị có khoảng đổi màu nằm trong bước nhảy pH.",
      highlights: ["Ở $25\\,^\\circ\\text{C}$, điểm tương đương có pH lớn hơn $7$"],
      caption: "Muối của acid yếu và base mạnh bị thủy phân, làm dung dịch có tính base.",
      footer: "Mọi giá trị pH trong phần này ứng với $25\\,^\\circ\\text{C}$.",
    },
  },
  docs: {
    jsx: `import { BookSectionDividerSection } from "mdx-books/lib";

<BookSectionDividerSection
  anchorId="phan-bat-bien"
  title="Bất biến vòng lặp"
  sectionNumber="2"
  lead="Từ chạy thử vài đầu vào sang lập luận đúng với mọi đầu vào."
/>`,
  },
};
