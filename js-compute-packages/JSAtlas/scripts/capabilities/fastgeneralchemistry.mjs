export default {
  supported: [
    {
      id: 'gc-periodic',
      title: 'Bảng tuần hoàn (118 nguyên tố), Cấu hình e & Liên kết',
      summary: 'Tra cứu 118 nguyên tố, cấu hình electron (kể cả ngoại lệ Cr, Cu), Lewis/VSEPR & lực liên phân tử.',
      apiIds: ['fastgeneralchemistry-getelementdata', 'fastgeneralchemistry-computeelectronconfiguration', 'fastgeneralchemistry-analyzelewisandvsepr'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'gc-equilibrium',
      title: 'Oxi hóa–khử, Nhiệt hóa học, Động học & Điện hóa',
      summary: 'Cân bằng phương trình oxi hóa–khử, tính enthalpy, cân bằng ICE/Le Chatelier, pH/chuẩn độ & pin Galvani/Nernst.',
      apiIds: ['fastgeneralchemistry-balanceredoxequation', 'fastgeneralchemistry-computeoxidationstates'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Phản ứng điện hóa và cân bằng dung dịch nước tính ở điều kiện chuẩn 298K hoặc hệ số hoạt độ lý tưởng.',
  ],
  gaps: [
    'Chưa hỗ trợ tính toán hóa lượng tử DFT/ab-initio cho phân tử đa nguyên tử.',
  ],
  roadmap: [
    'Bổ sung thêm các scene chuẩn độ đa axit và giản đồ thế điện cực Latimer/Frost.',
  ],
};
