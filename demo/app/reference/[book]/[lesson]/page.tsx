import { AutoRefresh } from "../../../../components/auto-refresh";
import { ErrorBox } from "../../../../components/error-box";
import { ReferenceArea } from "../../../../components/reference-area";
import { ReferenceView } from "../../../../components/reference-view";
import { loadLesson } from "../../../../lib/books";

import "../../original-co-dien.css";
import "../../original-blocks.css";

export const dynamic = "force-dynamic";

export default async function ReferencePage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book, lesson } = await params;
  const { version, entry, document } = loadLesson(book, lesson);

  return (
    <ReferenceArea>
      <AutoRefresh version={version} />
      {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
      {document ? <ReferenceView lesson={document} /> : null}
    </ReferenceArea>
  );
}
