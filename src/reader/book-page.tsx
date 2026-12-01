// Trang sách (M2 nhóm 4): bìa, tên sách, tác giả, lời giới thiệu, nút đọc và mục lục.
// Web đặt địa chỉ trang này; thư viện chỉ đưa ra thành phần.
import type { BookDocument } from "../core/document.ts";
import { BookImage } from "./book-image.tsx";
import { bookLessons, ChapterList } from "./book-toc.tsx";
import type { AssetUrl, LessonHref, LinkComponent } from "./links.ts";
import { DoneCount, StartReading } from "./progress.tsx";

/** `title-page`: một cột như trang tựa. `side-cover`: màn rộng thì bìa đứng bên cạnh. */
export type BookPageLayout = "title-page" | "side-cover";

/** Bìa sách. Không khai `cover` thì dựng bìa chữ từ tên sách và tác giả. */
export function BookCover({ book, assetUrl }: { book: BookDocument; assetUrl?: AssetUrl }) {
  if (book.cover) {
    return (
      <div data-block="book-cover" data-variant="image">
        <BookImage
          image={book.cover}
          lessonId={null}
          alt={`Bìa sách ${book.title}`}
          assetUrl={assetUrl}
          eager
        />
      </div>
    );
  }
  return (
    // Chữ trên bìa lặp lại tên sách và tác giả ở ngay bên cạnh, nên trình đọc màn hình bỏ qua.
    <div data-block="book-cover" data-variant="text" aria-hidden="true">
      <span data-part="cover-title">{book.title}</span>
      {book.subtitle ? <span data-part="cover-subtitle">{book.subtitle}</span> : null}
      <span data-part="cover-ornament" />
      {book.authors ? <span data-part="cover-authors">{book.authors.join(", ")}</span> : null}
    </div>
  );
}

interface BookPageProps {
  book: BookDocument;
  lessonHref: LessonHref;
  linkComponent?: LinkComponent;
  assetUrl?: AssetUrl;
  layout?: BookPageLayout;
}

export function BookPage({
  book,
  lessonHref,
  linkComponent,
  assetUrl,
  layout = "title-page",
}: BookPageProps) {
  const Link = linkComponent ?? "a";
  const lessons = bookLessons(book);
  const readLink = (lessonId: string, label: string) => (
    <Link key={lessonId} href={lessonHref(lessonId)} data-part="start">
      {label}
    </Link>
  );
  return (
    <div data-part="book-shell">
      <div data-block="book-page" data-variant={layout}>
        <header data-part="book-intro">
          <BookCover book={book} assetUrl={assetUrl} />
          <div data-part="book-info">
            <h1 data-part="book-title">{book.title}</h1>
            {book.subtitle ? <p data-part="subtitle">{book.subtitle}</p> : null}
            {book.authors ? <p data-part="authors">{book.authors.join(", ")}</p> : null}
            {lessons[0] ? (
              <StartReading
                bookId={book.id}
                lessonIds={lessons.map((lesson) => lesson.id)}
                // Liên kết dựng sẵn ở máy chủ, nên web đưa thành phần liên kết nào cũng được.
                start={readLink(lessons[0].id, "Bắt đầu đọc")}
                resume={lessons.map((lesson) => readLink(lesson.id, "Đọc tiếp"))}
              />
            ) : null}
          </div>
        </header>
        {book.description ? (
          <section data-part="description" aria-label="Lời giới thiệu">
            {book.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        ) : null}
        <nav data-part="contents" aria-label="Mục lục">
          <h2>Mục lục</h2>
          <DoneCount bookId={book.id} lessonIds={lessons.map((lesson) => lesson.id)} />
          <ChapterList book={book} lessonHref={lessonHref} linkComponent={linkComponent} />
        </nav>
      </div>
    </div>
  );
}
