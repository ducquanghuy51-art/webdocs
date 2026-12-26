// Hồ sơ 9 phần của "Lộ trình & Mục tiêu" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookAgendaRoadmapProfile: TemplateProfile<"book", "agenda-roadmap"> = {
  id: "agenda-roadmap",
  medium: "book",
  purposeVi: "Người đọc thấy bài gồm những chặng nào, theo thứ tự nào và nên dành bao lâu cho mỗi chặng.",
  rules: { pageBreak: "between-items" },
  fields: {
    agenda: "Các chặng theo thứ tự đọc: một chuỗi, hoặc tên kèm diễn giải, thời lượng; nhiều nhất một chặng đặt emphasis.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    agenda: { items: { min: 2, ideal: 4, max: 8 }, characters: { min: 4, ideal: 40, max: 90 } },
  },
  overflow: { strategy: "error", noteVi: "Quá tám chặng thì hiện thông báo; hãy gộp chặng để lộ trình nằm gọn trên một trang." },
  focalPoint: { field: "agenda", reasonVi: "Trang chỉ có danh sách chặng; chặng trọng tâm (nếu có) mang nền nhấn duy nhất." },
  layout: "shell",
  samples: {
    typical: {
      anchorId: "lo-trinh-bat-bien-vong-lap",
      title: "Bất biến vòng lặp",
      subtitle: "Bốn chặng để chứng minh một vòng lặp đúng",
      agenda: [
        { title: "Trực giác về đại lượng không đổi", durationLabel: "15 phút" },
        { title: "Phát biểu bất biến", detail: "Khởi tạo, duy trì và kết thúc.", durationLabel: "25 phút" },
        { title: "Tìm kiếm nhị phân", detail: "Chứng minh giá trị cần tìm không bị loại mất.", durationLabel: "30 phút", emphasis: true },
        { title: "Bài tập và tổng kết", durationLabel: "20 phút" },
      ],
    },
    shortest: { anchorId: "lo-trinh-on-tap", title: "Ôn tập", agenda: ["Lý thuyết", "Bài tập"] },
    longest: {
      anchorId: "lo-trinh-chuyen-de-xac-suat",
      eyebrow: "Chuyên đề 4 · Xác suất",
      title: "Lộ trình chuyên đề xác suất có điều kiện và Bayes",
      subtitle: "Tám chặng nối từ không gian mẫu đến bài toán chẩn đoán trong thực tế đời sống",
      agenda: [
        { title: "Ôn lại phép thử, không gian mẫu và biến cố", durationLabel: "20 phút" },
        { title: "Xác suất có điều kiện", detail: "Thu hẹp không gian mẫu khi đã biết một biến cố xảy ra.", durationLabel: "35 phút" },
        { title: "Quy tắc nhân và sơ đồ cây", detail: "Nhân dọc theo nhánh, cộng giữa các nhánh.", durationLabel: "30 phút" },
        { title: "Hai biến cố độc lập", detail: "Phân biệt độc lập với xung khắc.", durationLabel: "25 phút" },
        { title: "Công thức xác suất toàn phần", durationLabel: "30 phút" },
        { title: "Định lý Bayes", detail: "Đảo chiều điều kiện: từ $P(B \\mid A)$ sang $P(A \\mid B)$.", durationLabel: "40 phút", emphasis: true },
        { title: "Bài toán chẩn đoán", detail: "Vì sao một kết quả xét nghiệm dương tính chưa đủ để kết luận người đó mắc bệnh.", durationLabel: "35 phút" },
        { title: "Tự kiểm tra cuối chuyên đề và chữa bài", durationLabel: "45 phút" },
      ],
      highlights: ["Tổng thời lượng 260 phút"],
      caption: "Chặng 6 là trọng tâm; chặng 7 áp dụng ngay công thức vừa học.",
      footer: "Thời lượng dành cho lớp học; tự đọc có thể lâu hơn.",
    },
  },
  docs: {
    jsx: `import { BookAgendaRoadmapSection } from "mdx-books/lib";

<BookAgendaRoadmapSection
  anchorId="lo-trinh-bat-bien-vong-lap"
  title="Bất biến vòng lặp"
  agenda={["Trực giác", { title: "Phát biểu bất biến", durationLabel: "25 phút", emphasis: true }]}
/>`,
  },
};
