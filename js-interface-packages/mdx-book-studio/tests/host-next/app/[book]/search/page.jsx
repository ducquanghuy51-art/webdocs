import Link from "next/link";
import { BookTheme, BookSearchForm, BookSearchResults, searchResultHref } from "mdx-books/reader";

import { currentUser, gate } from "../../../lib/host";

export const dynamic = "force-dynamic";

// Trang tìm kiếm do máy chủ dựng: biểu mẫu GET gửi ?q=..., cổng đọc lọc kết quả theo quyền của người đọc.
export default async function SearchRoute({ params, searchParams }) {
  const { book } = await params;
  const raw = (await searchParams).q;
  const query = typeof raw === "string" ? raw : "";
  const user = await currentUser();
  const [catalog, outcome] = await Promise.all([gate.catalog(book, user), query ? gate.search(book, query, user) : undefined]);
  return (
    <BookTheme book={catalog.status === "ok" ? catalog.book : {}} theme="paper">
    <main>
      <p><Link href={`/${book}`}>← Trang sách</Link></p>
      <BookSearchForm action={`/${book}/search`} query={query} />
      {outcome ? (
        <BookSearchResults outcome={outcome} query={query} resultHref={(row) => searchResultHref(row, (id) => `/${book}/${id}`)} />
      ) : null}
    </main>
    </BookTheme>
  );
}