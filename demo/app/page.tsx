import Link from "next/link";

import { AutoRefresh } from "../components/auto-refresh";
import { ErrorBox } from "../components/error-box";
import { loadLibrary } from "../lib/books";

export const dynamic = "force-dynamic";

export default function BookListPage() {
  const { version, entries } = loadLibrary();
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
    </main>
  );
}
