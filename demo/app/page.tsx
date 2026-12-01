import { probeMessage } from "../../src/core/probe";

export default function HomePage() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 32 }}>
      <h1>mdx-books: trang thử bước 1</h1>
      <p>Chữ có dấu: Định nghĩa, Định lý, Ễ Ữ Ặ Ợ.</p>
      <p>{probeMessage}</p>
    </main>
  );
}
