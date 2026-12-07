import Link from "next/link";

import { AutoRefresh } from "../components/auto-refresh";
import { ErrorBox } from "../components/error-box";
import { loadLibrary } from "../lib/books";
import { AccessSwitch } from "../components/access-switch";
import { currentUser, gate, listPublished, lockVariant } from "../lib/published";

export const dynamic = "force-dynamic";

export default async function BookListPage() {
  const { version, entries } = loadLibrary();
  const user = await currentUser();
  const published = await Promise.all(
    (await listPublished()).map(async (id) => ({ id, catalog: await gate().catalog(id, user) })),
  );
  return (
    <main>
      <AutoRefresh version={version} />
      <h1>Sách thử nghiệm</h1>
      {entries.length === 0 ? <p>Chưa có cuốn nào trong thư mục sách.</p> : null}
      <ul>
        {entries.map((entry) => (
          <li key={entry.folder}>
            <Link href={`/books/${encodeURIComponent(entry.folder)}`}>
              {entry.ok ? entry.compiled.book.title : entry.folder}
            </Link>{" "}
            <small>(thư mục {entry.folder})</small>
            {entry.ok ? null : <ErrorBox problem={entry.problem} />}
          </li>
        ))}
      </ul>
      <h2>Sách đã đăng</h2>
      <AccessSwitch user={user} variant={await lockVariant()} next="/" />
      {published.length === 0 ? <p>Chưa đăng cuốn nào (lệnh: npm run book:publish).</p> : null}
      <ul>
        {published.map((item) => (
          <li key={item.id}>
            {item.catalog.status === "ok" ? (
              <>
                <Link href={`/published/${encodeURIComponent(item.id)}`}>{item.catalog.book.title}</Link>{" "}
                <small>(bản {item.catalog.revision})</small>
              </>
            ) : (
              <>
                {item.id}: <small>không mở được sách đã đăng</small>
              </>
            )}
          </li>
        ))}
      </ul>    </main>
  );
}
