// Dàn một bài tập: đề bài, rồi gợi ý và lời giải đóng sẵn (syntax.md mục 8).
import type { ReactNode } from "react";

import type { BlockNode, ContentBlock, InlineNode } from "../../../../schema/document.ts";
import { BookBlockView } from "../../stage/flow/book-block-view.tsx";
import { BookExerciseReveal, type RevealItem } from "./book-exercise-reveal.tsx";
import { BookSolutionsTabs } from "./book-solutions-tabs.tsx";

interface ExerciseViewProps {
  block: ContentBlock;
  renderTitle: (title: InlineNode[]) => ReactNode;
  renderContent: (blocks: BlockNode[]) => ReactNode;
}

const isTag = (tag: "Hint" | "Solution") => (node: BlockNode): node is ContentBlock =>
  node.type === "block" && node.tag === tag;

export function BookExerciseView({ block, renderTitle, renderContent }: ExerciseViewProps) {
  const hints = block.children.filter(isTag("Hint"));
  const solutions = block.children.filter(isTag("Solution"));
  // Compiler bảo đảm đề bài đứng trước, nên phần còn lại là đề bài.
  const statement = block.children.slice(0, block.children.length - hints.length - solutions.length);

  const items: RevealItem[] = hints.map((hint, index) => ({
    kind: "hint",
    summary: (
      <span data-part="label">{hints.length > 1 ? `${hint.label} ${index + 1}` : hint.label}</span>
    ),
    content: renderContent(hint.children),
  }));

  const [first] = solutions;
  if (first) {
    const single = solutions.length === 1;
    items.push({
      kind: "solution",
      summary: (
        <>
          <span data-part="label">{first.label}</span>
          {single && first.title ? (
            <>
              {" "}
              <span data-part="title">{renderTitle(first.title)}</span>
            </>
          ) : null}
        </>
      ),
      content: single ? (
        renderContent(first.children)
      ) : (
        <BookSolutionsTabs
          label="Các lời giải"
          tabs={solutions.map((solution, index) => ({
            title: solution.title ? renderTitle(solution.title) : `Cách ${index + 1}`,
            content: renderContent(solution.children),
          }))}
        />
      ),
    });
  }

  return (
    <BookBlockView
      block={block}
      title={block.title ? renderTitle(block.title) : null}
      after={items.length ? <BookExerciseReveal items={items} /> : null}
    >
      {renderContent(statement)}
    </BookBlockView>
  );
}
