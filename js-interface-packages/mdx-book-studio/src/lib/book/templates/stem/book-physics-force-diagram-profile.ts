// Hồ sơ 9 phần của "Sơ đồ lực" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookPhysicsForceDiagramProfile: TemplateProfile<"book", "physics-force-diagram"> = {
  id: "physics-force-diagram",
  medium: "book",
  purposeVi: "Người đọc nhận ra từng lực tác dụng lên vật, hướng và độ lớn của nó.",
  rules: { pageBreak: "keep-together" },
  fields: {
    quantities: "Đại lượng đã cho và cần tìm: ký hiệu, ý nghĩa, giá trị, đơn vị; hoặc một câu.",
    forceDiagram: "Dữ liệu sơ đồ lực: tên vật, góc mặt nghiêng, từng vectơ với góc và độ lớn.",
    formulaLatex: "Phương trình định luật II Newton (LaTeX không có dấu $).",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
    quantities: { items: { min: 1, ideal: 4, max: 6 }, characters: { min: 2, ideal: 20, max: 40 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; hình vẽ lại theo bề rộng cột, chữ giữ nguyên cỡ.",
  },
  focalPoint: { field: "forceDiagram", reasonVi: "Sơ đồ lực là nội dung chính; danh sách đại lượng chỉ chú giải cho hình." },
  layout: "split",
  samples: {
    typical: {
      anchorId: "so-do-luc-mat-nghieng",
      title: "Vật trượt trên mặt phẳng nghiêng",
      subtitle: "Phân tích lực theo định luật II Newton",
      formulaLatex: "\\vec{P} + \\vec{N} + \\vec{F}_{\\text{ms}} = m\\vec{a}",
      quantities: [
        { symbolLatex: "m", meaning: "Khối lượng vật", value: "5,0", unit: "kg" },
        { symbolLatex: "\\alpha", meaning: "Góc nghiêng", value: "30°" },
        { symbolLatex: "\\mu", meaning: "Hệ số ma sát trượt", value: "0,20" },
        { symbolLatex: "a", meaning: "Gia tốc", value: "3,20", unit: "m/s²" },
      ],
      caption: "Lấy $g = 9{,}8\\ \\text{m/s}^2$; gia tốc vẽ nét gạch vì không phải là lực.",
      forceDiagram: {
        bodyLabel: "m = 5,0 kg",
        inclineAngleDeg: 30,
        vectors: [
          { label: "Phản lực", symbolLatex: "N", angleDeg: 120, magnitude: 42.44, valueLabel: "42,4", unit: "N", tone: "info" },
          { label: "Trọng lực", symbolLatex: "P", angleDeg: 270, magnitude: 49, valueLabel: "49,0", unit: "N", tone: "danger" },
          { label: "Lực ma sát trượt", symbolLatex: "F_{\\text{ms}}", angleDeg: 30, magnitude: 8.49, valueLabel: "8,5", unit: "N", tone: "warning" },
          { label: "Gia tốc", symbolLatex: "a", angleDeg: 210, magnitude: 3.2, valueLabel: "3,2", unit: "m/s²", tone: "success" },
        ],
      },
    },
    shortest: {
      anchorId: "so-do-luc-vat-nam-yen",
      title: "Nằm yên",
      quantities: ["$P = N$, $a = 0$"],
      forceDiagram: {
        vectors: [
          { label: "Phản lực", symbolLatex: "N", angleDeg: 90, magnitude: 19.6, unit: "N" },
          { label: "Trọng lực", symbolLatex: "P", angleDeg: 270, magnitude: 19.6, unit: "N" },
        ],
      },
    },
    longest: {
      anchorId: "so-do-luc-ma-sat-nghi",
      eyebrow: "Bài toán 2.4 · Động lực học",
      title: "Thùng hàng nằm yên trên tấm ván đặt nghiêng một góc 20°",
      subtitle: "Ma sát nghỉ cân bằng thành phần trọng lực dọc theo mặt phẳng nghiêng",
      formulaLatex: "\\vec{P} + \\vec{N} + \\vec{F}_{\\text{msn}} = \\vec{0}",
      quantities: [
        { symbolLatex: "m", meaning: "Khối lượng thùng hàng", value: "12", unit: "kg" },
        { symbolLatex: "\\alpha", meaning: "Góc nghiêng của tấm ván", value: "20°" },
        { symbolLatex: "\\mu_n", meaning: "Hệ số ma sát nghỉ cực đại", value: "0,50" },
        { symbolLatex: "P", meaning: "Trọng lượng $mg$", value: "117,6", unit: "N" },
        { symbolLatex: "N", meaning: "Độ lớn phản lực vuông góc của tấm ván", value: "110,5", unit: "N" },
        "$F_{\\text{msn}} = P\\sin\\alpha \\approx 40{,}2\\ \\text{N} < \\mu_n N$",
      ],
      forceDiagram: {
        bodyLabel: "m = 12 kg",
        inclineAngleDeg: 20,
        vectors: [
          { label: "Phản lực", symbolLatex: "N", angleDeg: 110, magnitude: 110.51, valueLabel: "110,5", unit: "N", tone: "info" },
          { label: "Trọng lực", symbolLatex: "P", angleDeg: 270, magnitude: 117.6, valueLabel: "117,6", unit: "N", tone: "danger" },
          { label: "Lực ma sát nghỉ", symbolLatex: "F_{\\text{msn}}", angleDeg: 20, magnitude: 40.22, valueLabel: "40,2", unit: "N", tone: "warning" },
        ],
      },
      caption: "Ma sát nghỉ tự điều chỉnh độ lớn; vật chỉ trượt khi $\\tan\\alpha > \\mu_n$, tức $\\alpha$ lớn hơn khoảng $26{,}6°$.",
      highlights: ["Ba lực đặt tại trọng tâm", "Tổng hợp lực bằng không"],
      footer: "Lấy $g = 9{,}8\\ \\text{m/s}^2$.",
    },
  },
  docs: {
    jsx: `import { BookPhysicsForceDiagramSection } from "mdx-books/lib";

<BookPhysicsForceDiagramSection
  anchorId="so-do-luc"
  title="Vật nằm yên trên sàn"
  quantities={["$P = N$"]}
  forceDiagram={{
    vectors: [
      { label: "Phản lực", symbolLatex: "N", angleDeg: 90, magnitude: 19.6, unit: "N" },
      { label: "Trọng lực", symbolLatex: "P", angleDeg: 270, magnitude: 19.6, unit: "N" },
    ],
  }}
/>`,
  },
};
