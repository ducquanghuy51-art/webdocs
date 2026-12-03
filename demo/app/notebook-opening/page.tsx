import Link from "next/link";

// M8 nhóm 2: hai kiểu đầu bài đầu chương của theme notebook, đặt cạnh nhau để chủ dự án chọn.
const VARIANTS = [
  { id: "1", label: "Phương án 1 “Nhãn vở”" },
  { id: "2", label: "Phương án 2 “Đề mục viết tay”" },
];

export default function NotebookOpeningPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
      </p>
      <h1>Theme notebook: đầu bài đầu chương</h1>
      <p>Đang dùng tạm phương án 1. Chế độ màu theo lựa chọn ở “Tùy chọn đọc” của bài.</p>
      <div data-part="compare">
        {VARIANTS.map((variant) => (
          <figure key={variant.id}>
            <figcaption>
              {variant.label} (<a href={`/notebook-opening/frame?variant=${variant.id}`}>mở riêng</a>)
            </figcaption>
            <iframe src={`/notebook-opening/frame?variant=${variant.id}`} title={variant.label} style={{ minHeight: 640 }} />
          </figure>
        ))}
      </div>
    </div>
  );
}
