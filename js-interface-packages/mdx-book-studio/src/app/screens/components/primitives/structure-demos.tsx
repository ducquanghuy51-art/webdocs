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
  BookQuoteBlock,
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
  BookSectionHeader: () => <BookSectionHeader badge="1.2" eyebrow="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" />,
  BookFootnoteBar: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} />,
  BookQuoteBlock: () => <BookQuoteBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" />,
  BookTopicPillBar: () => <BookTopicPillBar items={[{ label: "Giải tích", emphasis: true }, { label: "Hình học" }]} />,
  BookCallout: () => (
    <div>
      {CALLOUT_SAMPLES.map(([tone, title, text]) => (
        <BookCallout key={tone} tone={tone} title={title}>
          <BookText text={text} />
        </BookCallout>
      ))}
    </div>
  ),
  BookTimelineRail: () => (
    <BookTimelineRail
      title="Ba mốc của cơ học"
      items={[
        { time: "1687", title: "Ba định luật Newton", detail: "Nền tảng cơ học cổ điển" },
        { time: "1905", title: "Thuyết tương đối hẹp", detail: "Vận tốc ánh sáng không đổi", emphasis: true },
        { time: "1925", title: "Cơ học lượng tử", detail: "Mô tả thế giới vi mô" },
      ]}
      caption="Mốc được nhấn là chủ đề của chương."
    />
  ),
  BookProcessChevronFlow: () => (
    <BookProcessChevronFlow
      title="Khảo sát hàm số"
      steps={[
        { title: "Tập xác định", detail: "Tìm các giá trị làm hàm số có nghĩa" },
        { title: "Đạo hàm", detail: "Tìm điểm làm đạo hàm bằng 0", emphasis: true },
        { title: "Bảng biến thiên", detail: "Xét dấu rồi kết luận" },
      ]}
    />
  ),
  BookCycleRadialDiagram: () => (
    <BookCycleRadialDiagram
      title="Vòng tuần hoàn của nước"
      centerLabel="Nước"
      nodes={[
        { title: "Bốc hơi", detail: "Nhờ nhiệt mặt trời", emphasis: true },
        { title: "Ngưng tụ", detail: "Thành mây" },
        { title: "Mưa", detail: "Rơi xuống đất" },
        { title: "Chảy về biển", detail: "Qua sông suối" },
      ]}
    />
  ),
  BookHierarchyTreeGraph: () => (
    <BookHierarchyTreeGraph
      title="Phân loại số"
      root={{
        id: "r",
        title: "Số thực",
        children: [
          { id: "q", title: "Số hữu tỉ", badge: "ℚ", emphasis: true, children: [{ id: "z", title: "Số nguyên", badge: "ℤ", children: [{ id: "n", title: "Số tự nhiên", badge: "ℕ" }] }] },
          { id: "i", title: "Số vô tỉ", detail: "Không viết được thành phân số" },
        ],
      }}
    />
  ),
  BookMatrixQuadrant2x2: () => (
    <BookMatrixQuadrant2x2
      title="Sắp xếp việc ôn tập"
      xAxisLabel="Mức độ gấp"
      yAxisLabel="Mức độ quan trọng"
      quadrants={[
        { title: "Lên lịch", detail: "Quan trọng, chưa gấp" },
        { title: "Làm ngay", detail: "Quan trọng và gấp", emphasis: true },
        { title: "Bỏ qua", detail: "Không quan trọng, chưa gấp" },
        { title: "Làm nhanh", detail: "Gấp, ít quan trọng" },
      ]}
    />
  ),
  BookVennOverlapDiagram: () => (
    <BookVennOverlapDiagram
      title="Ước của 12 và của 18"
      sets={[
        { title: "Ước của 12", items: ["4", "12"] },
        { title: "Ước của 18", items: ["9", "18"] },
      ]}
      intersectionLabel="1 2 3 6"
      caption="Phần giao là các ước chung."
    />
  ),
  BookConnectorAnnotation: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} title="Điểm cực trị" />,
};
