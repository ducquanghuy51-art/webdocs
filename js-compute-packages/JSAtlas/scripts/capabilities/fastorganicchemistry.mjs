export default {
  supported: [
    {
      id: 'oc-structure',
      title: 'Công thức phân tử, Đồng phân, Danh pháp IUPAC & Phổ IR/MS',
      summary: 'Tìm CTĐGN/CTPT từ dữ liệu đốt cháy, độ bất bão hòa, phân tích phổ IR/MS, đồng phân & danh pháp.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'oc-reactions',
      title: 'Hiđrocacbon, Dẫn xuất, Este–Lipit, Cacbohiđrat, Amin & Polime',
      summary: 'Quy tắc Markovnikov, thế halogen, tổng hợp este, xà phòng hóa, phản ứng tráng bạc & trùng hợp.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Vẽ cấu trúc phân tử 2D dạng khung xương/công thức cấu tạo chuẩn hóa trên SceneIR.',
  ],
  gaps: [
    'Chưa hỗ trợ phân tích phổ NMR 2D (COSY/HSQC/HMBC) hay tổng hợp ngược đa bước tự động.',
  ],
  roadmap: [
    'Bổ sung thêm sơ đồ cơ chế phản ứng (SN1/SN2/E1/E2) và cấu dạng ghế xiclohexan.',
  ],
};
