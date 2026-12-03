import Link from "next/link";

// M7 nhóm 4: hai phương án cho trang sách, thanh đi lại và màn hình khóa của theme modern, đặt
// cạnh nhau để chủ dự án chọn. Chọn xong thì bỏ thư mục này.
const SETS = [
  { id: "book", title: "Trang sách", names: ["Phương án 1 “Bìa bên trái”", "Phương án 2 “Canh giữa”"] },
  { id: "nav", title: "Thanh đi lại đầu và cuối bài", names: ["Phương án 1 “Đường kẻ”", "Phương án 2 “Ô bấm”"] },
  { id: "lock", title: "Màn hình khóa", names: ["Phương án 1 “Vạch bên trái”", "Phương án 2 “Khung nền giữa trang”"] },
];

export default function ModernPagesPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
      </p>
      <h1>Theme modern: ba chi tiết cần chọn</h1>
      <p>Đang dùng tạm phương án 1 ở cả ba chỗ. Chế độ màu theo lựa chọn ở “Tùy chọn đọc”.</p>
      {SETS.map((set) => (
        <section key={set.id}>
          <h2>{set.title}</h2>
          <div data-part="compare">
            {set.names.map((name, index) => {
              const src = `/modern-pages/frame?set=${set.id}&variant=${index + 1}`;
              return (
                <figure key={name}>
                  <figcaption>
                    {name} (<a href={src}>mở riêng</a>)
                  </figcaption>
                  <iframe src={src} title={name} style={{ minHeight: set.id === "lock" ? 420 : 720 }} />
                </figure>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
