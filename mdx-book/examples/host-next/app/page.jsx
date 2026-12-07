import Link from "next/link";
import { ClassicTheme } from "mdx-books/reader";

import { currentUser, gate, listBooks } from "../lib/host";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await currentUser();
  const books = await Promise.all((await listBooks()).map(async (id) => ({ id, catalog: await gate.catalog(id, user) })));
  return (
    <ClassicTheme theme="paper">
    <main style={{ maxWidth: 640, margin: "0 auto", padding: 24 }}>
      <h1>Sách</h1>
      <form method="post" action="/api/as">
        <span>Xem như: </span>
        <button name="as" value="guest" aria-pressed={user === "guest"}>Khách chưa mua</button>{" "}
        <button name="as" value="buyer" aria-pressed={user === "buyer"}>Người đã mua</button>
      </form>
      <ul>
        {books.map(({ id, catalog }) => (
          <li key={id}>
            {catalog.status === "ok" ? <Link href={`/${id}`}>{catalog.book.title}</Link> : `${id}: không mở được`}
          </li>
        ))}
      </ul>
    </main>
    </ClassicTheme>
  );
}