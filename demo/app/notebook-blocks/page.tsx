import Link from "next/link";

// M8 nhóm 3: hai phương án cho khối bổ trợ và cho bài tập của theme notebook, đặt cạnh nhau để
// chủ dự án chọn. Chọn xong thì bỏ thư mục này.
const SETS = [
  {
    id: "aux",
    title: "Cách phân biệt các khối bổ trợ",
    names: ["Phương án 1 “Khung nét đứt”", "Phương án 2 “Vạch lề”"],
  },
  { id: "exercise", title: "Kiểu bài tập", names: ["Phương án 1 “Phiếu bài tập”", "Phương án 2 “Kẻ đôi”"] },
];

export default function NotebookBlocksPage() {
  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href="/">← Danh sách sách</Link>
      </p>
      <h1>Theme notebook: hai chi tiết cần chọn</h1>
      <p>Đang dùng tạm phương án 1 ở cả hai chỗ. Chế độ màu theo lựa chọn ở “Tùy chọn đọc” của một bài bất kỳ.</p>
      {SETS.map((set) => (
        <section key={set.id}>
          <h2>{set.title}</h2>
          <div data-part="compare">
            {set.names.map((name, index) => {
              const src = `/notebook-blocks/frame?set=${set.id}&variant=${index + 1}`;
              return (
                <figure key={name}>
                  <figcaption>
                    {name} (<a href={src}>mở riêng</a>)
                  </figcaption>
                  <iframe src={src} title={name} style={{ minHeight: 640 }} />
                </figure>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
