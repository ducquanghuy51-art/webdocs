import Link from "next/link";

import { DeviceFrame } from "../../../../components/device-frame";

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
        <Link href={`/books/${bookPath}`}>← Danh sách bài</Link>
        <a href={`/compare/${bookPath}/${lessonPath}`}>Đối chiếu bản cũ</a>
        <a href="/math">So hai cách hiển thị công thức</a>
      </p>
      <DeviceFrame src={`/frame/${bookPath}/${lessonPath}`} title="Xem trước bài" />
    </div>
  );
}
