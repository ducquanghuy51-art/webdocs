import Link from "next/link";

import "./variants.css";

// M8 nhóm 4: hai phương án cho trang sách, thanh đi lại và màn hình khóa của theme notebook, đặt
// cạnh nhau để chủ dự án chọn. Chọn xong thì bỏ thư mục này.
const SETS = [
  { id: "book", title: "Trang sách", names: ["Phương án 1 “Nhãn vở bên bìa”", "Phương án 2 “Bìa giữa trang”"] },
  { id: "nav", title: "Thanh đi lại đầu và cuối bài", names: ["Phương án 1 “Thẻ đóng khung”", "Phương án 2 “Gạch mực”"] },
  { id: "lock", title: "Màn hình khóa", names: ["Phương án 1 “Phiếu đóng khung”", "Phương án 2 “Vạch lề đỏ”"] },
];

export default function NotebookPagesPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
      </p>
      <h1>Theme notebook: ba chi tiết cần chọn</h1>
      <p>Đang dùng tạm phương án 1 ở cả ba chỗ. Chế độ màu theo lựa chọn ở “Tùy chọn đọc”. Trang sách đặt trên, dưới để thấy bố cục khi khung rộng.</p>
      {SETS.map((set) => (
        <section key={set.id}>
          <h2>{set.title}</h2>
          <div data-part="compare" data-stacked={set.id === "book" || undefined}>
            {set.names.map((name, index) => {
              const src = `/notebook-pages/frame?set=${set.id}&variant=${index + 1}`;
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
