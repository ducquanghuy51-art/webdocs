import Link from "next/link";

import { DeviceFrame } from "../../../../components/device-frame";
import { StatementStyleButtons } from "../../../../components/theme-choice";

export default async function LessonPreviewPage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book, lesson } = await params;
  const bookPath = encodeURIComponent(decodeURIComponent(book));
  const lessonPath = encodeURIComponent(decodeURIComponent(lesson));

  return (
    <div data-part="preview">
      <p data-part="links">
        <Link href={`/books/${bookPath}`}>← Trang sách</Link>
        <a href={`/compare/${bookPath}/${lessonPath}`}>Đối chiếu bản cũ</a>      </p>
      {lessonPath === "theorem-list" ? <StatementStyleButtons /> : null}
      <DeviceFrame src={`/frame/${bookPath}/${lessonPath}`} title="Xem trước bài" />
    </div>
  );
}
