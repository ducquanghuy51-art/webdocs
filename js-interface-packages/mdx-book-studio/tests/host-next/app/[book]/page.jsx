import Link from "next/link";
import { BookPage, BookTheme, ReaderOptions, ReaderToolbar, BookSearchForm } from "mdx-books/reader";

import { assetUrl, currentUser, gate } from "../../lib/host";

export const dynamic = "force-dynamic";

export default async function BookRoute({ params }) {
  const { book } = await params;
  const catalog = await gate.catalog(book, await currentUser());
  if (catalog.status !== "ok") return <main><p>Không có sách này.</p></main>;
  return (
    <BookTheme book={catalog.book} theme="paper">
    <main>
      <p><Link href="/">← Sách</Link></p>
      <ReaderToolbar>
        <ReaderOptions />
      </ReaderToolbar>
      <BookSearchForm action={`/${book}/search`} />
      <BookPage
        book={catalog.book}
        lessonHref={(id) => `/${book}/${id}`}
        assetUrl={assetUrl(book)}
        locked={new Set(catalog.locked)}
      />
    </main>
    </BookTheme>
  );
}