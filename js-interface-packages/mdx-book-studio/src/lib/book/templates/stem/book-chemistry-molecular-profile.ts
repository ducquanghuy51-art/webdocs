// Hồ sơ 9 phần của "Cấu trúc phân tử" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookChemistryMolecularProfile: TemplateProfile<"book", "chemistry-molecular"> = {
  id: "chemistry-molecular",
  medium: "book",
  purposeVi: "Người đọc nối được công thức với hình dạng và tính chất của phân tử.",
  rules: { pageBreak: "keep-together" },
  fields: {
    formulaLatex: "Công thức của chất (LaTeX không có dấu $).",
    atoms: "Các nguyên tử và tọa độ phẳng.",
    bonds: "Các liên kết giữa nguyên tử.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
    atoms: { items: { min: 1, ideal: 3, max: 12 }, characters: { min: 1, ideal: 3, max: 6 } },
    bonds: { items: { min: 0, ideal: 2, max: 11 }, characters: { min: 0, ideal: 8, max: 24 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; hình vẽ lại theo bề rộng cột, chữ giữ nguyên cỡ.",
  },
  focalPoint: { field: "atoms", reasonVi: "Hình cấu trúc là thứ công thức không nói được: góc và hướng liên kết." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "cau-truc-carbon-dioxide",
      title: "Phân tử carbon dioxide",
      subtitle: "Liên kết phân cực trong một phân tử không phân cực",
      formulaLatex: "\\mathrm{CO_2}",
      atoms: [
        { id: "o1", element: "O", x: -90, y: 0, polarity: "delta-" },
        { id: "c", element: "C", x: 0, y: 0, polarity: "delta+", emphasis: true },
        { id: "o2", element: "O", x: 90, y: 0, polarity: "delta-" },
      ],
      bonds: [
        { from: "o1", to: "c", order: 2 },
        { from: "c", to: "o2", order: 2 },
      ],
      caption: "Hai liên kết C=O phân cực ngược chiều nhau nên momen lưỡng cực của phân tử bằng không.",
      highlights: ["Đường thẳng, góc O–C–O bằng 180°", "Liên kết C=O dài 116 pm"],
    },
    shortest: {
      anchorId: "phan-tu-hydrogen",
      title: "Hydrogen",
      formulaLatex: "\\mathrm{H_2}",
      atoms: [
        { id: "h1", element: "H", x: -40, y: 0 },
        { id: "h2", element: "H", x: 40, y: 0 },
      ],
      bonds: [{ from: "h1", to: "h2" }],
    },
    longest: {
      anchorId: "cau-truc-phan-tu-acetone",
      eyebrow: "Mục 3.4 · Liên kết cộng hóa trị",
      title: "Phân tử acetone và liên kết đôi C=O phân cực mạnh",
      subtitle: "Một nhóm carbonyl phẳng nằm giữa hai nhóm methyl có cấu trúc tứ diện",
      formulaLatex: "\\mathrm{CH_3COCH_3}",
      atoms: [
        { id: "carbon-nhom-carbonyl", element: "C", x: 0, y: 0, polarity: "delta+", emphasis: true },
        { id: "oxygen", element: "O", x: 0, y: -75, polarity: "delta-" },
        { id: "c1", element: "C", x: -68, y: 42 },
        { id: "c2", element: "C", x: 68, y: 42 },
        { id: "h11", element: "H", x: -68, y: 104 },
        { id: "h12", element: "H", x: -122, y: 74 },
        { id: "h13", element: "H", x: -124, y: 14 },
        { id: "h21", element: "H", x: 68, y: 104 },
        { id: "h22", element: "H", x: 122, y: 74 },
        { id: "h23", element: "H", x: 124, y: 14 },
      ],
      bonds: [
        { from: "carbon-nhom-carbonyl", to: "oxygen", order: 2 },
        { from: "carbon-nhom-carbonyl", to: "c1" },
        { from: "carbon-nhom-carbonyl", to: "c2" },
        { from: "c1", to: "h11" },
        { from: "c1", to: "h12" },
        { from: "c1", to: "h13" },
        { from: "c2", to: "h21" },
        { from: "c2", to: "h22" },
        { from: "c2", to: "h23" },
      ],
      caption: "Liên kết C=O hút electron về phía oxygen nên carbon của nhóm carbonyl mang một phần điện tích dương.",
      highlights: [
        "Góc C–C–C khoảng 116°, liên kết C=O dài 121 pm",
        "Momen lưỡng cực 2,9 D, khối lượng mol 58,08 g/mol",
        "Không tạo liên kết hydrogen giữa các phân tử acetone",
      ],
      footer: "Số liệu cấu trúc của phân tử ở thể khí, đã làm tròn.",
    },
  },
  docs: {
    jsx: `import { BookChemistryMolecularSection } from "mdx-books/lib";

<BookChemistryMolecularSection
  anchorId="phan-tu-hydrogen"
  title="Phân tử hydrogen"
  formulaLatex={String.raw\`\\mathrm{H_2}\`}
  atoms={[
    { id: "h1", element: "H", x: -40, y: 0 },
    { id: "h2", element: "H", x: 40, y: 0 },
  ]}
  bonds={[{ from: "h1", to: "h2" }]}
/>`,
  },
};
