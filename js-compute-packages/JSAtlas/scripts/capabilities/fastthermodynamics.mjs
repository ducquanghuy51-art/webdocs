export default {
  supported: [
    {
      id: 'thermo-gas',
      title: 'Chất khí & Phương trình trạng thái khí lý tưởng',
      summary: 'Boyle, Charles, Gay-Lussac, hỗn hợp Dalton, bình thông nhau, ống thủy ngân & pít-tông.',
      apiIds: ['fastthermodynamics-creategasstate', 'fastthermodynamics-solveidealgas', 'fastthermodynamics-buildscene'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'thermo-cycles',
      title: 'Nguyên lý I–II, Chu trình Carnot/Otto/Diesel & Nhiệt lượng',
      summary: 'Tính công, nhiệt, biến thiên nội năng, hiệu suất chu trình nhiệt, chuyển thể và truyền nhiệt.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Mô hình hóa khí lý tưởng đơn/đa nguyên tử; chưa dùng bảng hơi nước thực (IAPWS-97).',
  ],
  gaps: [
    'Chưa hỗ trợ truyền nhiệt 2D/3D theo phần tử hữu hạn (FEM).',
  ],
  roadmap: [
    'Bổ sung ví dụ vẽ biểu đồ P-V, P-T, V-T và chu trình Carnot/Otto trực quan bằng renderSvg.',
  ],
};
