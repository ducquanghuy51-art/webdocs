import Link from "next/link";

import { CompareFrames } from "../../../../components/compare-frames";

export default async function ComparePage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book, lesson } = await params;
  const path = [book, lesson].map((part) => encodeURIComponent(decodeURIComponent(part))).join("/");
  return (
    <div data-part="preview">
      <p>
        <Link href={`/books/${path}`}>← Xem bài</Link>
      </p>
      <CompareFrames path={path} />
    </div>
  );
}
