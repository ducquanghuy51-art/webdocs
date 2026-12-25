import type { PrimitiveCatalogItem } from "./types";

/** Nhóm typography, code, media, surfaces. Mã dựng mẫu nằm ở screens/components/primitives/content-demos.tsx. */
export const CONTENT_PRIMITIVES: readonly PrimitiveCatalogItem[] = [
  { id: "BookRichMathText", category: "Typography", audited: true, titleVi: "Văn bản Toán học kết hợp", descriptionVi: "Hiển thị đoạn văn xen kẽ công thức LaTeX inline/display, chữ đậm và ký hiệu khoa học." },
  { id: "BookScientificNumber", category: "Typography", audited: true, titleVi: "Số khoa học & Đơn vị", descriptionVi: "Định dạng số theo chuẩn khoa học (a × 10ⁿ), sai số ± và đơn vị SI gọn gàng." },
  { id: "BookAnnotatedEquation", category: "Typography", audited: true, titleVi: "Phương trình có chú thích", descriptionVi: "Trình bày công thức trọng tâm kèm danh sách chú giải từng ký hiệu đại lượng." },
  { id: "BookEquationDerivation", category: "Typography", audited: true, titleVi: "Chuỗi biến đổi công thức", descriptionVi: "Xếp dọc từng bước biến đổi toán học kèm lý do ngắn và làm nổi bật kết quả." },
  { id: "BookBeforeAfterCompare", category: "Media", audited: true, titleVi: "Đối chiếu Trước / Sau", descriptionVi: "So sánh trực quan trạng thái trước và sau khi biến đổi hoặc chuẩn hóa." },
  { id: "BookSurfaceCard", category: "Surfaces", audited: true, titleVi: "Thẻ bề mặt sách", descriptionVi: "Khung thẻ chuẩn theo bảng màu giấy/chủ đề sách để bọc nội dung học thuật." },
  { id: "CodeView", category: "Code", audited: false, titleVi: "Khối mã nguồn có tô màu cú pháp", descriptionVi: "Hiển thị đoạn mã trong sách theo từng dòng token hóa, hỗ trợ cuộn bàn phím." },
  { id: "BookImage", category: "Media", audited: false, titleVi: "Ảnh minh họa sách (Lazy & Alt)", descriptionVi: "Thẻ ảnh chuẩn sách có sẵn width/height chống giật layout và cảnh báo khi thiếu assetUrl." },
  { id: "AudioView", category: "Media", audited: false, titleVi: "Trình phát âm thanh kèm bản ghi lời", descriptionVi: "Phát tệp âm thanh qua cổng đọc (preload=\"none\") kèm mục gập bản ghi lời (transcript)." },
  { id: "SimulationView", category: "Media", audited: false, titleVi: "Khung mô phỏng tương tác cách ly", descriptionVi: "Nhúng mô phỏng HTML trong iframe sandbox=\"allow-scripts\" (không allow-same-origin) đảm bảo an toàn." },
  { id: "VideoPlayer", category: "Media", audited: false, titleVi: "Khung video tải theo yêu cầu", descriptionVi: "Chỉ dựng iframe YouTube/Vimeo khi người đọc bấm \"Xem video\", giảm request thừa khi mở trang." },
  { id: "VideoView", category: "Media", audited: false, titleVi: "Khối video nhúng kèm chú thích", descriptionVi: "Bọc VideoPlayer cùng mô tả, liên kết xem trên YouTube/Vimeo và chú thích figcaption." },
];
