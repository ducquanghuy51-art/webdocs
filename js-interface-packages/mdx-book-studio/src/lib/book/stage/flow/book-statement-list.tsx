// Trang "Danh sách định lý": mỗi mục là một liên kết tới khối, gồm số và tên.
import type { StatementEntry, StatementGroup } from "../../../../schema/document.ts";
import { romanNumeral } from "../../../core/text/roman-numeral.ts";
import { renderInline, type InlineContext } from "../../../primitives/typography/render-inline.tsx";

export function BookStatementList({
  chapters,
  context,
}: {
  chapters: StatementGroup[];
  context: InlineContext;
}) {
  const { lessonHref, Link, preview } = context;
  const entry = (item: StatementEntry) => {
    const content = (
      <>
        <span data-part="label">
          {item.label} {item.number}
        </span>
        {item.title ? (
          <>
            {" "}
            {/* Tên nằm trong liên kết, nên không tạo thêm liên kết bên trong. */}
            <span data-part="title">{renderInline(item.title, { ...context, textOnly: true })}</span>
          </>
        ) : null}
      </>
    );
    if (!lessonHref || preview) return <span data-part="statement">{content}</span>;
    const anchor = item.target ? `#${item.target}` : "";
    return (
      <Link href={`${lessonHref(item.lessonId)}${anchor}`} data-part="statement">
        {content}
      </Link>
    );
  };

  return (
    <div data-part="statements">
      {chapters.map((chapter) => (
        <section key={chapter.number}>
          <h2>
            Chương {romanNumeral(chapter.number)} · {chapter.title}
          </h2>
          <ul>
            {chapter.items.map((item) => (
              <li key={`${item.label} ${item.number}`}>{entry(item)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
