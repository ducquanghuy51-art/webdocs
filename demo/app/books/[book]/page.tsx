import Link from "next/link";

import { AutoRefresh } from "../../../components/auto-refresh";
import { DeviceFrame } from "../../../components/device-frame";
import { ErrorBox } from "../../../components/error-box";
import { BookPageStyleButtons } from "../../../components/theme-choice";
import { findBook, loadLibrary } from "../../../lib/books";

export const dynamic = "force-dynamic";

export default async function BookPreviewPage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);
  const bookPath = encodeURIComponent(decodeURIComponent(book));

  return (
    <div data-part="preview">
      <AutoRefresh version={version} />
      <p data-part="links">
        <Link href="/">← Chọn sách</Link>
      </p>
      {!entry ? <p>Không có cuốn sách này trong thư mục sách.</p> : null}
      {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
      {entry?.ok ? (
        <>
          {entry.compiled.warnings.map((warning) => (
            <p key={warning} data-part="warning">
              Cảnh báo: {warning}
            </p>
          ))}
          <BookPageStyleButtons />
          <DeviceFrame src={`/frame/${bookPath}`} title="Xem trước trang sách" />
        </>
      ) : null}
    </div>
  );
}
