// Hồ sơ 9 phần của "Phản ứng hóa học" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookChemistryReactionProfile: TemplateProfile<"book", "chemistry-reaction"> = {
  id: "chemistry-reaction",
  medium: "book",
  purposeVi: "Người đọc liên hệ được phương trình phản ứng với năng lượng hoạt hóa và biến thiên enthalpy.",
  rules: { pageBreak: "between-items" },
  fields: {
    formulaLatex: "Phương trình phản ứng đã cân bằng (LaTeX không có dấu $).",
    energyProfile: "Số liệu giản đồ năng lượng; Ea tính từ mức chất đầu.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 80 } },
  },
  overflow: {
    strategy: "error",
    noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; phương trình dài tự thu cỡ, không dưới 0,75 cỡ chữ thân.",
  },
  focalPoint: { field: "energyProfile", reasonVi: "Giản đồ cho thấy cùng lúc Ea, ΔH và tác dụng của xúc tác." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "phan-huy-hydrogen-peroxide",
      title: "Phân hủy hydrogen peroxide",
      subtitle: "Xúc tác làm giảm năng lượng hoạt hóa, không đổi ΔH",
      formulaLatex: "\\mathrm{H_2O_2(l) \\longrightarrow H_2O(l) + \\tfrac{1}{2}O_2(g)}",
      energyProfile: {
        reactantsEnergy: 100,
        activationEnergy: 75,
        catalyzedActivationEnergy: 56,
        productsEnergy: 2,
        unit: "kJ/mol",
        reactantsLabel: "H₂O₂",
        productsLabel: "H₂O + ½O₂",
      },
      caption: "Xúc tác ion $\\mathrm{I^-}$ đi qua hai giai đoạn; giản đồ gộp thành một đỉnh để so độ cao rào năng lượng.",
      highlights: [
        "$\\Delta_r H^{\\circ}_{298} = -98{,}0\\ \\text{kJ/mol}$",
        "Chậm: $\\mathrm{H_2O_2 + I^- \\to H_2O + IO^-}$",
        "Nhanh: $\\mathrm{H_2O_2 + IO^- \\to H_2O + O_2 + I^-}$",
      ],
    },
    shortest: {
      anchorId: "nitrogen-dioxide-va-carbon-monoxide",
      title: "Khử NO₂",
      formulaLatex: "\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}",
      energyProfile: { reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: "kJ/mol" },
    },
    longest: {
      anchorId: "phan-huy-hydrogen-iodide",
      eyebrow: "Mục 5.2 · Động hóa học",
      title: "Phân hủy hydrogen iodide trên bề mặt kim loại vàng",
      subtitle: "Phản ứng thu nhiệt nhẹ, rào năng lượng giảm rõ khi có xúc tác dị thể",
      formulaLatex: "\\mathrm{2HI(g) \\longrightarrow H_2(g) + I_2(g)}",
      energyProfile: {
        reactantsEnergy: 0,
        activationEnergy: 184,
        catalyzedActivationEnergy: 105,
        productsEnergy: 9.4,
        unit: "kJ/mol",
        reactantsLabel: "2HI",
        productsLabel: "H₂ + I₂",
        deltaHLabel: "ΔH = +9,4 kJ/mol",
      },
      caption: "Xúc tác không làm thay đổi vị trí cân bằng, chỉ làm hệ đạt cân bằng nhanh hơn.",
      highlights: ["$E_a$ giảm từ 184 xuống 105 kJ/mol", "$\\Delta H$ giữ nguyên"],
      footer: "Số liệu $E_a$ theo giá trị thường dẫn trong giáo trình hóa lý; $\\Delta H$ tính cho $\\mathrm{I_2}$ ở thể khí.",
    },
  },
  docs: {
    jsx: `import { BookChemistryReactionSection } from "mdx-books/lib";

<BookChemistryReactionSection
  anchorId="khu-no2"
  title="Khử NO₂ bằng CO"
  formulaLatex={String.raw\`\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}\`}
  energyProfile={{ reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: "kJ/mol" }}
/>`,
  },
};
