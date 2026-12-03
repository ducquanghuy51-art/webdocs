import Link from "next/link";

import { DraftCompare } from "../../components/theme-drafts";

export default function ThemeDraftsPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
        <a href="/frame/calculus-models/continuity">Cùng bài bằng giao diện đang có</a>
        <a href="/theme-drafts/frame">Mở riêng khung bài</a>
      </p>
      <h1>Theme notebook: chọn hướng nhìn (M8 nhóm 1)</h1>
      <p>
        Chỉ tạo kiểu cho đầu bài, đoạn văn, tiêu đề mục, định nghĩa, định lý, ví dụ, lưu ý, công thức và hình. Các
        khối khác (hệ quả, phương pháp, bảng, cạm bẫy, tổng kết...) chưa tạo kiểu ở cả ba phương án.
      </p>
      <DraftCompare />
    </div>
  );
}
