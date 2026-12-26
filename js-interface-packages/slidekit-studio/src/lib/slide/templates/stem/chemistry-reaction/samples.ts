import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'chemistry-reaction'>;

export const chemistryReactionSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Hóa học 10 · Tốc độ phản ứng',
    sectionCode: 'Bài 6.2',
    title: 'Xúc tác phân hủy hydrogen peroxide',
    formulaLatex: '\\mathrm{H_2O_2(l) \\longrightarrow H_2O(l) + \\tfrac{1}{2}O_2(g)}',
    energyProfile: {
      reactantsEnergy: 100,
      activationEnergy: 75,
      catalyzedActivationEnergy: 56,
      productsEnergy: 2,
      unit: 'kJ/mol',
      reactantsLabel: 'H₂O₂',
      productsLabel: 'H₂O + ½O₂',
      deltaHLabel: 'ΔH = −98 kJ/mol',
    },
    mechanismSteps: [
      { title: 'Chậm', detail: '$\\mathrm{H_2O_2 + I^- \\to H_2O + IO^-}$' },
      { title: 'Nhanh', detail: '$\\mathrm{H_2O_2 + IO^- \\to H_2O + O_2 + I^-}$' },
    ],
    conditions: ['Xúc tác ion $\\mathrm{I^-}$; giản đồ gộp hai giai đoạn.'],
  },
  shortest: {
    title: 'Khử NO₂ bằng CO',
    formulaLatex: '\\mathrm{NO_2 + CO \\longrightarrow NO + CO_2}',
    energyProfile: { reactantsEnergy: 226, activationEnergy: 134, productsEnergy: 0, unit: 'kJ/mol' },
  },
  longest: {
    eyebrow: 'Hóa học 10 · Động hóa học và xúc tác dị thể',
    sectionCode: 'Mục 5.2',
    title: 'Phân hủy hydrogen iodide trên bề mặt kim loại vàng',
    subtitle: 'Phản ứng thu nhiệt nhẹ, rào năng lượng giảm rõ khi có xúc tác',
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
    mechanismSteps: [
      { title: 'Hấp phụ', detail: 'HI bám lên bề mặt vàng.' },
      { title: 'Phản ứng', detail: 'Liên kết H–I yếu đi và đứt.' },
      { title: 'Giải hấp', detail: '$\\mathrm{H_2}$ và $\\mathrm{I_2}$ rời bề mặt.' },
    ],
    conditions: ['Xúc tác Au rắn, chất phản ứng ở thể khí.', 'Xúc tác không làm đổi vị trí cân bằng.'],
    source: 'Năng lượng hoạt hóa theo giá trị thường dẫn trong giáo trình hóa lý.',
  },
};
