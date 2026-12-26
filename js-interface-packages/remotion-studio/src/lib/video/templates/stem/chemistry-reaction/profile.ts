import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const chemistryReactionProfile: TemplateProfile<'video', 'chemistry-reaction'> = {
  id: 'chemistry-reaction',
  medium: 'video',
  purposeVi: 'Người học thấy phản ứng cần vượt rào năng lượng nào và tỏa hay thu nhiệt.',
  rules: {enterFrames: 160, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    formulaLatex: 'Phương trình phản ứng (LaTeX, dùng \\mathrm{…}).',
    energyProfile: 'Giản đồ năng lượng: mức chất đầu, Ea tính từ chất đầu, mức sản phẩm.',
    enthalpyLatex: 'Biến thiên enthalpy (LaTeX).',
    mechanismSteps: 'Các bước cơ chế hoặc nhận xét.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 28, max: 34}},
    subtitle: {characters: {min: 0, ideal: 44, max: 70}},
    mechanismSteps: {items: {min: 1, ideal: 2, max: 3}, characters: {min: 4, ideal: 40, max: 55}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; phương trình tự vừa bề rộng.',
  },
  focalPoint: {field: 'energyProfile', reasonVi: 'Giản đồ cho thấy cùng lúc Ea, ΔH và tác dụng của xúc tác.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Hóa học 11',
      title: 'Phân hủy hydrogen peroxide',
      subtitle: 'Xúc tác hạ rào năng lượng, không đổi ΔH',
      formulaLatex: '\\mathrm{H_2O_2(l) \\longrightarrow H_2O(l) + \\tfrac{1}{2}O_2(g)}',
      energyProfile: {
        reactantsEnergy: 100,
        activationEnergy: 75,
        catalyzedActivationEnergy: 56,
        productsEnergy: 2,
        unit: 'kJ/mol',
        reactantsLabel: 'H₂O₂',
        productsLabel: 'H₂O + ½O₂',
      },
      enthalpyLatex: '\\Delta H^\\circ_{298} = -98{,}0\\ \\text{kJ/mol}',
      mechanismSteps: ['Chậm: H₂O₂ + I⁻ → H₂O + IO⁻', 'Nhanh: H₂O₂ + IO⁻ → H₂O + O₂ + I⁻'],
    },
    shortest: {
      title: 'Khử NO₂',
      formulaLatex: '\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}',
      energyProfile: {reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: 'kJ/mol'},
    },
    longest: {
      eyebrow: 'Mục 5.2 · Động hóa học',
      title: 'Phân hủy hydrogen iodide trên vàng',
      subtitle: 'Phản ứng thu nhiệt nhẹ, rào năng lượng giảm khi có xúc tác',
      formulaLatex: '\\mathrm{2HI(g) \\longrightarrow H_2(g) + I_2(g)}',
      energyProfile: {
        reactantsEnergy: 0,
        activationEnergy: 184,
        catalyzedActivationEnergy: 105,
        productsEnergy: 9.4,
        unit: 'kJ/mol',
        reactantsLabel: '2HI',
        productsLabel: 'H₂ + I₂',
        deltaHLabel: 'ΔH = +9,4 kJ/mol',
      },
      enthalpyLatex: '\\Delta H = +9{,}4\\ \\text{kJ/mol}',
      mechanismSteps: [
        'HI hấp phụ lên bề mặt vàng, liên kết H–I yếu đi',
        'Hai nguyên tử H và I trên bề mặt kết hợp thành H₂ và I₂',
        'Xúc tác không làm chuyển dịch cân bằng',
      ],
      caption: '$E_a$ theo giá trị thường dẫn trong giáo trình; $\\Delta H$ tính cho $\\mathrm{I_2}$ thể khí.',
    },
  },
  docs: {
    mdx: `<VideoChemistryReactionScene
  title="Khử NO₂"
  formulaLatex="\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}"
  energyProfile={{reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: 'kJ/mol'}}
/>`,
    jsx: `import {VideoChemistryReactionScene} from '@lib/video';

export const Example = () => (
  <VideoChemistryReactionScene
    title="Khử NO₂"
    formulaLatex="\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}"
    energyProfile={{reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: 'kJ/mol'}}
  />
);`,
  },
};
