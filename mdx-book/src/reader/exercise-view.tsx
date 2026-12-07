// Dàn một bài tập: đề bài, rồi gợi ý và lời giải đóng sẵn (syntax.md mục 8).
import type { ReactNode } from "react";

import type { BlockNode, ContentBlock, InlineNode } from "../core/document.ts";
import { BlockView } from "./block-view.tsx";
import { ExerciseReveal, type RevealItem } from "./exercise-reveal.tsx";
import { SolutionsTabs } from "./solutions-tabs.tsx";

interface ExerciseViewProps {
  block: ContentBlock;
  renderTitle: (title: InlineNode[]) => ReactNode;
  renderContent: (blocks: BlockNode[]) => ReactNode;
}

const isTag = (tag: "Hint" | "Solution") => (node: BlockNode): node is ContentBlock =>
  node.type === "block" && node.tag === tag;

export function ExerciseView({ block, renderTitle, renderContent }: ExerciseViewProps) {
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
        <SolutionsTabs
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
    <BlockView
      block={block}
      title={block.title ? renderTitle(block.title) : null}
      after={items.length ? <ExerciseReveal items={items} /> : null}
    >
      {renderContent(statement)}
    </BlockView>
  );
}
