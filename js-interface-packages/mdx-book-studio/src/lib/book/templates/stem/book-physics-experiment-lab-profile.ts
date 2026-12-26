// Hồ sơ 9 phần của "Thí nghiệm vật lý" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookPhysicsExperimentLabProfile: TemplateProfile<"book", "physics-experiment-lab"> = {
  id: "physics-experiment-lab",
  medium: "book",
  purposeVi: "Người đọc lặp lại được phép đo và rút ra kết luận từ số liệu.",
  rules: { pageBreak: "between-items" },
  fields: {
    measurements: "Số đo và điều kiện đo: nhãn, giá trị, đơn vị; hoặc một câu.",
    formulaLatex: "Công thức lý thuyết đem so với số liệu (LaTeX không có dấu $).",
    dataTable: "Bảng số liệu: cột (tên, đơn vị) và hàng.",
    circuit: "Sơ đồ mạch điện mắc nối tiếp.",
    visual: "Hình thí nghiệm do người soạn đưa vào, ví dụ `<BookSpringOscillator />`.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
    measurements: { items: { min: 1, ideal: 3, max: 5 }, characters: { min: 4, ideal: 24, max: 56 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; bảng rộng hơn cột cuộn ngang trên màn hình.",
  },
  focalPoint: { field: "measurements", reasonVi: "Số đo là bằng chứng của thí nghiệm; mọi phần khác giải thích chúng." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "thi-nghiem-con-lac-lo-xo",
      title: "Chu kì của con lắc lò xo",
      subtitle: "Đo thời gian 10 dao động với các khối lượng khác nhau",
      formulaLatex: "T = 2\\pi\\sqrt{\\dfrac{m}{k}}",
      dataTable: {
        columns: [
          { key: "m", label: "m", unit: "kg", align: "right" },
          { key: "t10", label: "t₁₀", unit: "s", align: "right" },
          { key: "T", label: "T", unit: "s", align: "right" },
          { key: "T2", label: "T²", unit: "s²", align: "right" },
        ],
        rows: [
          { id: "1", cells: { m: "0,100", t10: "8,89", T: "0,889", T2: "0,790" } },
          { id: "2", cells: { m: "0,200", t10: "12,57", T: "1,257", T2: "1,579" } },
          { id: "3", cells: { m: "0,300", t10: "15,39", T: "1,539", T2: "2,369" } },
          { id: "4", cells: { m: "0,500", t10: "19,87", T: "1,987", T2: "3,948" } },
        ],
      },
      measurements: [
        { label: "Độ cứng lò xo", value: "5,0", unit: "N/m" },
        { label: "Biên độ thả", value: "4", unit: "cm" },
      ],
      caption: "Đo 10 dao động rồi chia 10 để giảm sai số bấm giờ.",
      highlights: ["$T^2/m \\approx 7{,}9\\ \\text{s}^2/\\text{kg}$ ở cả bốn lần đo, khớp với $4\\pi^2/k$"],
    },
    shortest: {
      anchorId: "thi-nghiem-do-chu-ki",
      title: "Chu kì",
      measurements: ["Đo: $T = 2\\ \\text{s}$"],
    },
    longest: {
      anchorId: "thi-nghiem-dinh-luat-ohm",
      eyebrow: "Thực hành 3 · Dòng điện không đổi",
      title: "Kiểm nghiệm định luật Ohm cho mạch chỉ có điện trở",
      subtitle: "Đo cường độ dòng điện qua điện trở khi thay đổi hiệu điện thế hai đầu",
      formulaLatex: "I = \\dfrac{U}{R}",
      circuit: {
        elements: [
          { id: "nguon", kind: "source", label: "U", value: "6 V" },
          { id: "khoa", kind: "switch", label: "K", state: "closed" },
          { id: "tro", kind: "resistor", label: "R", value: "12 Ω" },
        ],
        currentLabel: "I = 0,5 A",
      },
      dataTable: {
        columns: [
          { key: "u", label: "U", unit: "V", align: "right" },
          { key: "i", label: "I", unit: "A", align: "right" },
        ],
        rows: [
          { id: "1", cells: { u: "1,5", i: "0,125" } },
          { id: "2", cells: { u: "3,0", i: "0,250" } },
          { id: "3", cells: { u: "4,5", i: "0,375" } },
          { id: "4", cells: { u: "6,0", i: "0,500" } },
        ],
      },
      measurements: [
        { label: "Giới hạn đo của vôn kế", value: "10", unit: "V" },
        { label: "Giới hạn đo của ampe kế", value: "0,6", unit: "A" },
        { label: "Điện trở cần đo", value: "12", unit: "Ω" },
        { label: "Nhiệt độ phòng", value: "25", unit: "°C" },
        "Đóng khóa K chỉ khi đọc số để điện trở không nóng lên.",
      ],
      caption: "Tỉ số $U/I$ bằng $12\\ \\Omega$ ở mọi lần đo, nên đồ thị $I$ theo $U$ là đoạn thẳng đi qua gốc tọa độ, hệ số góc $1/R$.",
      highlights: ["Vôn kế mắc song song", "Ampe kế mắc nối tiếp"],
      footer: "Số liệu lý tưởng hóa: bỏ qua sai số của dụng cụ và điện trở của dây nối.",
    },
  },
  docs: {
    jsx: `import { BookPhysicsExperimentLabSection, BookSpringOscillator } from "mdx-books/lib";

<BookPhysicsExperimentLabSection
  anchorId="con-lac-lo-xo"
  title="Con lắc lò xo"
  visual={<BookSpringOscillator amplitude={4} unit="cm" period={1.99} />}
  measurements={[{ label: "Chu kì đo được", value: "1,99", unit: "s" }]}
/>`,
  },
};
