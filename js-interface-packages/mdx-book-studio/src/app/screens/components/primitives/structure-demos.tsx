import type { ReactElement } from "react";
import {
  BookConnectorAnnotation,
  BookCycleRadialDiagram,
  BookHierarchyTreeGraph,
  BookMatrixQuadrant2x2,
  BookProcessChevronFlow,
  BookTimelineRail,
  BookVennOverlapDiagram,
} from "../../../../lib/primitives/diagrams/index";
import {
  BookCallout,
  BookFootnoteBar,
  BookQuotePullBlock,
  BookSectionHeader,
  BookTopicPillBar,
} from "../../../../lib/primitives/overlays/index";
import { BookText } from "../../../../lib/book/templates/shared/book-template-text";

/** Đủ năm sắc thái; hộp không tiêu đề hiện tên sắc thái. */
const CALLOUT_SAMPLES = [
  ["neutral", undefined, "Từ đây trở đi, mọi hàm số được xét đều xác định trên một khoảng."],
  ["info", "Định lý", "Hàm số có đạo hàm tại $x_0$ thì liên tục tại $x_0$."],
  ["success", "Mẹo nhớ", "Đạo hàm của $x^n$ là $n x^{n-1}$: hạ số mũ xuống làm hệ số, rồi bớt mũ đi một."],
  ["warning", undefined, "Chiều ngược lại sai: $y = |x|$ liên tục tại $0$ nhưng không có đạo hàm tại đó."],
  ["danger", "Lỗi làm mất điểm", "Không được chia hai vế cho một biểu thức có thể bằng $0$."],
] as const;

/** Mẫu dựng của nhóm diagrams, overlays và phần đặc thù, theo id trong catalog/primitives/structure.ts. */
export const STRUCTURE_PRIMITIVE_DEMOS: Record<string, () => ReactElement> = {
  BookSectionHeader: () => <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" />,
  BookFootnoteBar: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} />,
  BookQuotePullBlock: () => <BookQuotePullBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" />,
  BookTopicPillBar: () => <BookTopicPillBar items={[{ label: "Giải tích", highlighted: true }, { label: "Hình học" }]} />,
  BookCallout: () => (
    <div>
      {CALLOUT_SAMPLES.map(([tone, title, text]) => (
        <BookCallout key={tone} tone={tone} title={title}>
          <BookText text={text} />
        </BookCallout>
      ))}
    </div>
  ),
  BookTimelineRail: () => <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} />,
  BookProcessChevronFlow: () => <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} />,
  BookCycleRadialDiagram: () => <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} />,
  BookHierarchyTreeGraph: () => <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} />,
  BookMatrixQuadrant2x2: () => <BookMatrixQuadrant2x2 quadrants={[{ title: "Q1", highlighted: true }, { title: "Q2" }, { title: "Q3" }, { title: "Q4" }]} />,
  BookVennOverlapDiagram: () => <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" />,
  BookConnectorAnnotation: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" />,
};
