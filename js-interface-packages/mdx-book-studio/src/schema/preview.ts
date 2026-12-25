// Cắt đúng phần đích của một dẫn chiếu ra khỏi bài, cho ô xem nhanh (M2 nhóm 3).
//
// Máy chủ của web gọi hàm này **sau khi đã kiểm quyền đọc** bài chứa đích. Hàm không tự
// kiểm quyền. Kết quả chỉ gồm phần đích, không kèm phần nào khác của bài.
import type { BlockNode, ContentBlock, LessonDocument } from "./document.ts";

export type PreviewContent =
  | { kind: "block"; block: ContentBlock }
  /** Dẫn chiếu tới cả một bài. */
  | {
      kind: "lesson";
      chapterNumber: number;
      chapterTitle: string;
      title: string;
      objectives?: ContentBlock;
    }
  /** Đích nằm trong gợi ý hoặc lời giải: không xem nhanh, để không lộ đáp án. */
  | { kind: "hidden" };

/** Câu trả lời của web cho ô xem nhanh. */
export type PreviewResult =
  | { status: "ok"; content: PreviewContent }
  | { status: "locked" }
  | { status: "error" };

interface Found {
  block: ContentBlock;
  /** Đích nằm trong gợi ý hoặc lời giải của bài tập. */
  answer: boolean;
}

function search(nodes: BlockNode[], id: string, answer: boolean): Found | undefined {
  for (const node of nodes) {
    if (node.type === "list") {
      for (const item of node.items) {
        const found = search(item, id, answer);
        if (found) return found;
      }
    }
    if (node.type !== "block") continue;
    const inside = answer || node.tag === "Hint" || node.tag === "Solution";
    if (node.id === id) return { block: node, answer: inside };
    const found = search(node.children, id, inside);
    if (found) return found;
  }
  return undefined;
}

/** Bài tập chỉ giữ đề bài. */
function withoutAnswers(block: ContentBlock): ContentBlock {
  if (block.tag !== "Exercise") return block;
  return {
    ...block,
    children: block.children.filter(
      (child) => !(child.type === "block" && (child.tag === "Hint" || child.tag === "Solution")),
    ),
  };
}

/** `null`: bài này không có đích đó. */
export function findPreview(lesson: LessonDocument, targetId: string): PreviewContent | null {
  if (targetId === lesson.id) {
    const objectives = lesson.blocks.find(
      (node): node is ContentBlock => node.type === "block" && node.tag === "Objectives",
    );
    return {
      kind: "lesson",
      chapterNumber: lesson.chapterNumber,
      chapterTitle: lesson.chapterTitle,
      title: lesson.title,
      ...(objectives ? { objectives } : {}),
    };
  }
  const found = search(lesson.blocks, targetId, false);
  if (!found) return null;
  return found.answer ? { kind: "hidden" } : { kind: "block", block: withoutAnswers(found.block) };
}
