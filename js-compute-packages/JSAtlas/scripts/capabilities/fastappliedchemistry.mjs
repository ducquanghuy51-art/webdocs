export default {
  supported: [
    {
      id: 'ac-safety-agri',
      title: 'Tam giác cháy nổ, Phân bón NPK & Chế biến dầu mỏ',
      summary: 'Phân loại đám cháy, áp suất nổ, phối trộn phân bón NPK, chưng cất phân đoạn & chỉ số Octane.',
      apiIds: ['fastappliedchemistry-analyzefiretriangle', 'fastappliedchemistry-formulatennpkblend', 'fastappliedchemistry-simulatefractionaldistillation'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'ac-complex-chem',
      title: 'Cơ chế phản ứng, Phức chất VB/CFT, Chuẩn độ & Cân bằng BigRat',
      summary: 'Tách trường tinh thể CFT, cân bằng EDTA, cân bằng phương trình hóa học bằng BigRat & đường cong chuẩn độ.',
      apiIds: ['fastappliedchemistry-analyzecomplexcft', 'fastappliedchemistry-balancechemicalequation', 'fastappliedchemistry-computetitrationcurve'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Mô phỏng tháp chưng cất và phản ứng công nghiệp dùng mô hình bậc cân bằng lý thuyết.',
  ],
  gaps: [
    'Chưa tích hợp mô phỏng dòng chảy công nghiệp thời gian thực (Aspen-style PFD động).',
  ],
  roadmap: [
    'Mở rộng thêm các ví dụ SMILES nâng cao và đồ họa tháp chưng cất đa đĩa.',
  ],
};
