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

/** Mẫu dựng của nhóm diagrams, overlays và phần đặc thù, theo id trong catalog/primitives/structure.ts. */
export const STRUCTURE_PRIMITIVE_DEMOS: Record<string, () => ReactElement> = {
  BookSectionHeader: () => <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" />,
  BookFootnoteBar: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} />,
  BookQuotePullBlock: () => <BookQuotePullBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" />,
  BookTopicPillBar: () => <BookTopicPillBar items={[{ label: "Giải tích", highlighted: true }, { label: "Hình học" }]} />,
  BookCallout: () => <BookCallout tone="important" title="Định lý">Mọi hàm khả vi đều liên tục.</BookCallout>,
  BookTimelineRail: () => <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} />,
  BookProcessChevronFlow: () => <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} />,
  BookCycleRadialDiagram: () => <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} />,
  BookHierarchyTreeGraph: () => <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} />,
  BookMatrixQuadrant2x2: () => <BookMatrixQuadrant2x2 quadrants={[{ title: "Q1", highlighted: true }, { title: "Q2" }, { title: "Q3" }, { title: "Q4" }]} />,
  BookVennOverlapDiagram: () => <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" />,
  BookConnectorAnnotation: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" />,
};
