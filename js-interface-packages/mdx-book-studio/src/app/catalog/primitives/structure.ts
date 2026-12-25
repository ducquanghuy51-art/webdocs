import type { PrimitiveCatalogItem } from "./types";

/** Nhóm diagrams, overlays và phần đặc thù. Mã dựng mẫu nằm ở screens/components/primitives/structure-demos.tsx. */
export const STRUCTURE_PRIMITIVES: readonly PrimitiveCatalogItem[] = [
  { id: "BookSectionHeader", category: "Overlays", audited: true, titleVi: "Tiêu đề mục sách", descriptionVi: "Cụm mở đầu chương/mục gồm số thứ tự, kicker, tiêu đề chính và phụ đề." },
  { id: "BookFootnoteBar", category: "Overlays", audited: true, titleVi: "Thanh chú thích cuối mục", descriptionVi: "Ghi nguồn tham khảo, lưu ý biên tập hoặc chú thích chân trang dạng đánh số." },
  { id: "BookQuotePullBlock", category: "Overlays", audited: true, titleVi: "Trích dẫn nổi bật", descriptionVi: "Khối trích dẫn nhận định học thuật hoặc câu nói kinh điển kèm tên tác giả." },
  { id: "BookTopicPillBar", category: "Overlays", audited: true, titleVi: "Thanh nhãn chủ đề", descriptionVi: "Dải tag phân loại nhánh kiến thức, bài học hoặc từ khóa cần nhấn mạnh." },
  { id: "BookCallout", category: "Overlays", audited: true, titleVi: "Hộp lưu ý / Định lý", descriptionVi: "Khung nhấn mạnh định lý, mẹo nhớ, cảnh báo lỗi sai thường gặp trong sách." },
  { id: "BookTimelineRail", category: "Diagrams", audited: true, titleVi: "Trục thời gian", descriptionVi: "Sơ đồ các mốc sự kiện, lịch sử phát triển hoặc tiến trình theo thời gian." },
  { id: "BookProcessChevronFlow", category: "Diagrams", audited: true, titleVi: "Sơ đồ quy trình bước", descriptionVi: "Chuỗi bước dạng mũi tên nối tiếp minh họa thuật toán hoặc quy trình thực hành." },
  { id: "BookCycleRadialDiagram", category: "Diagrams", audited: true, titleVi: "Sơ đồ chu trình tròn", descriptionVi: "Trực quan hóa vòng lặp, chu trình phản ứng hoặc phản hồi khép kín." },
  { id: "BookHierarchyTreeGraph", category: "Diagrams", audited: true, titleVi: "Sơ đồ cây phân cấp", descriptionVi: "Biểu diễn cấu trúc thư mục, phân loại khái niệm hoặc cây quyết định." },
  { id: "BookMatrixQuadrant2x2", category: "Diagrams", audited: true, titleVi: "Ma trận 4 góc phần tư", descriptionVi: "So sánh phân nhóm theo hai trục tiêu chí dạng bảng 2×2 có điểm nhấn." },
  { id: "BookVennOverlapDiagram", category: "Diagrams", audited: true, titleVi: "Biểu đồ Venn giao thoa", descriptionVi: "Minh họa quan hệ giao, hợp giữa hai tập hợp hoặc miền khái niệm." },
  { id: "BookConnectorAnnotation", category: "Diagrams", audited: true, titleVi: "Chú thích mũi tên nối", descriptionVi: "Đường nối SVG gắn nhãn trỏ tới điểm cực trị hoặc vị trí cần chú ý." },
];
