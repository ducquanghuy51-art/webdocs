import Link from "next/link";

// M7 nhóm 2: hai kiểu đầu bài đầu chương của theme modern, đặt cạnh nhau để chủ dự án chọn.
export default function ModernOpeningPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
      </p>
      <h1>Theme modern: đầu bài đầu chương</h1>
      <p>Đang dùng tạm phương án 1. Chế độ màu theo lựa chọn ở “Tùy chọn đọc” của bài.</p>
      <div data-part="compare">
        <figure>
          <figcaption>
            Phương án 1 “Dòng chữ” (<a href="/modern-opening/frame?variant=1">mở riêng</a>)
          </figcaption>
          <iframe src="/modern-opening/frame?variant=1" title="Phương án 1" style={{ minHeight: 640 }} />
        </figure>
        <figure>
          <figcaption>
            Phương án 2 “Số lớn” (<a href="/modern-opening/frame?variant=2">mở riêng</a>)
          </figcaption>
          <iframe src="/modern-opening/frame?variant=2" title="Phương án 2" style={{ minHeight: 640 }} />
        </figure>
      </div>
    </div>
  );
}
