// Trang sách (M2 nhóm 4): bìa, tên sách, tác giả, lời giới thiệu, nút đọc và mục lục.
// Web đặt địa chỉ trang này; thư viện chỉ đưa ra thành phần.
import { readingOrder, type BookDocument } from "../../../../schema/document.ts";
import { BookImage } from "../../../primitives/media/book-image.tsx";
import { bookLessons, BookChapterList } from "./book-toc.tsx";
import type { AssetUrl, LessonHref, LinkComponent } from "../../../core/links/links.ts";
import { BookDoneCount, BookStartReading } from "../../navigation/progress/book-progress-widgets.tsx";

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
  /** id các trang người đọc không đọc được, để đánh dấu "Khóa" ở mục lục. */
  locked?: ReadonlySet<string>;
}

/** Một cột canh giữa, như trang tựa của sách in. */
export function BookPage({ book, lessonHref, linkComponent, assetUrl, locked }: BookPageProps) {
  const Link = linkComponent ?? "a";
  const lessons = bookLessons(book);
  // "Bắt đầu đọc" tới trang đầu tiên, kể cả trang phụ; "Đọc tiếp" chỉ xét các bài.
  const [first] = readingOrder(book);
  const readLink = (lessonId: string, label: string) => (
    <Link key={lessonId} href={lessonHref(lessonId)} data-part="start">
      {label}
    </Link>
  );
  return (
    <div data-part="book-shell">
      <div data-block="book-page">
        <header data-part="book-intro">
          <BookCover book={book} assetUrl={assetUrl} />
          <div data-part="book-info">
            <h1 data-part="book-title">{book.title}</h1>
            {book.subtitle ? <p data-part="subtitle">{book.subtitle}</p> : null}
            {book.authors ? <p data-part="authors">{book.authors.join(", ")}</p> : null}
            {first ? (
              <BookStartReading
                bookId={book.id}
                lessonIds={lessons.map((lesson) => lesson.id)}
                // Liên kết dựng sẵn ở máy chủ, nên web đưa thành phần liên kết nào cũng được.
                start={readLink(first.id, "Bắt đầu đọc")}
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
          <BookDoneCount bookId={book.id} lessonIds={lessons.map((lesson) => lesson.id)} />
          <BookChapterList book={book} lessonHref={lessonHref} linkComponent={linkComponent} locked={locked} />
        </nav>
      </div>
    </div>
  );
}
