export default {
  supported: [
    {
      id: 'ic-nonmetals',
      title: 'Phi kim (Halogen VIIA, Nitơ, Lưu huỳnh)',
      summary: 'Tính chất halogen/halide, chu trình & phản ứng của Nitơ, Photpho, Lưu huỳnh.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'ic-metals',
      title: 'Kim loại kiềm/kiềm thổ, Nước cứng, Luyện kim & Phức chất 3d',
      summary: 'Bài toán CO2 + kiềm, làm mềm nước cứng, hợp kim, ăn mòn điện hóa, chuẩn độ KMnO4 & phức chất 3d.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Dữ liệu hợp chất vô cơ tập trung vào chương trình Hóa học phổ thông và Đại cương.',
  ],
  gaps: [
    'Chưa phủ sâu hóa học các nguyên tố họ Lantan/Actini (4f/5f) và vật liệu gốm tinh thể nâng cao.',
  ],
  roadmap: [
    'Mở rộng bộ scene sơ đồ tinh luyện kim loại và bảng màu phức chất kim loại chuyển tiếp.',
  ],
};
