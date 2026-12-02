import Link from "next/link";
import { SearchForm, SearchResults, searchResultHref } from "mdx-books/reader";

import { currentUser, gate } from "../../../lib/host";

export const dynamic = "force-dynamic";

// Trang tìm kiếm do máy chủ dựng: biểu mẫu GET gửi ?q=..., cổng đọc lọc kết quả theo quyền của người đọc.
export default async function SearchRoute({ params, searchParams }) {
  const { book } = await params;
  const raw = (await searchParams).q;
  const query = typeof raw === "string" ? raw : "";
  const outcome = query ? await gate.search(book, query, await currentUser()) : undefined;
  return (
    <main>
      <p><Link href={`/${book}`}>← Trang sách</Link></p>
      <SearchForm action={`/${book}/search`} query={query} />
      {outcome ? (
        <SearchResults outcome={outcome} query={query} resultHref={(row) => searchResultHref(row, (id) => `/${book}/${id}`)} />
      ) : null}
    </main>
  );
}