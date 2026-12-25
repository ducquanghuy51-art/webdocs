import type { PrimitiveCatalogItem } from "./types";

/** Nhóm typography, code, media, surfaces. Mã dựng mẫu nằm ở screens/components/primitives/content-demos.tsx. */
export const CONTENT_PRIMITIVES: readonly PrimitiveCatalogItem[] = [
  { id: "BookRichMathText", audited: true, titleVi: "Văn bản Toán học kết hợp", descriptionVi: "Hiển thị đoạn văn xen kẽ công thức LaTeX inline/display, chữ đậm và ký hiệu khoa học." },
  { id: "BookScientificNumber", audited: true, titleVi: "Số khoa học & Đơn vị", descriptionVi: "Định dạng số theo chuẩn khoa học (a × 10ⁿ), sai số ± và đơn vị SI gọn gàng." },
  { id: "BookAnnotatedEquation", audited: true, titleVi: "Phương trình có chú thích", descriptionVi: "Trình bày công thức trọng tâm kèm danh sách chú giải từng ký hiệu đại lượng." },
  { id: "BookEquationDerivation", audited: true, titleVi: "Chuỗi biến đổi công thức", descriptionVi: "Xếp dọc từng bước biến đổi toán học kèm lý do ngắn và làm nổi bật kết quả." },
  { id: "BookBeforeAfterCompare", audited: true, titleVi: "Đối chiếu Trước / Sau", descriptionVi: "So sánh trực quan trạng thái trước và sau khi biến đổi hoặc chuẩn hóa." },
  { id: "BookSurfaceCard", audited: true, titleVi: "Thẻ bề mặt sách", descriptionVi: "Khung thẻ chuẩn theo bảng màu giấy/chủ đề sách để bọc nội dung học thuật." },
  { id: "BookCodeBlock", audited: true, titleVi: "Khối mã nguồn", descriptionVi: "Đoạn mã viết tay có đánh số dòng và tô dòng; mã trong bài MDX được trình biên dịch tô màu cú pháp và hiện cùng kiểu khung." },
  { id: "BookMediaFrame", audited: true, titleVi: "Khung ảnh và nội dung trực quan", descriptionVi: "Ảnh kèm mô tả thay thế hoặc hình tự vẽ, giữ tỷ lệ, có chú thích và nguồn." },
  { id: "BookAudioView", audited: false, titleVi: "Trình phát âm thanh kèm bản ghi lời", descriptionVi: "Phát tệp âm thanh qua cổng đọc (preload=\"none\") kèm mục gập bản ghi lời (transcript)." },
  { id: "BookSimulationView", audited: false, titleVi: "Khung mô phỏng tương tác cách ly", descriptionVi: "Nhúng mô phỏng HTML trong iframe sandbox=\"allow-scripts\" (không allow-same-origin) đảm bảo an toàn." },
  { id: "BookVideoPlayer", audited: false, titleVi: "Khung video tải theo yêu cầu", descriptionVi: "Chỉ dựng iframe YouTube/Vimeo khi người đọc bấm \"Xem video\", giảm request thừa khi mở trang." },
  { id: "BookVideoView", audited: false, titleVi: "Khối video nhúng kèm chú thích", descriptionVi: "Bọc BookVideoPlayer cùng mô tả, liên kết xem trên YouTube/Vimeo và chú thích figcaption." },
];
