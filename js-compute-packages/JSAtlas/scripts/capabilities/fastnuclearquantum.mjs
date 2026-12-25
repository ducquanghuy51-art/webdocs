export default {
  supported: [
    {
      id: 'nq-quantum',
      title: 'Quang điện, Mẫu nguyên tử Bohr & Sóng vật chất',
      summary: 'Hiệu ứng quang điện, dãy quang phổ Hydro, tia X, bước sóng de Broglie & bất định Heisenberg.',
      apiIds: ['fastnuclearquantum-createphotocell', 'fastnuclearquantum-computebohrstate'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
    {
      id: 'nq-nuclear',
      title: 'Vật lý Hạt nhân, Năng lượng liên kết & Phóng xạ',
      summary: 'Cân bằng phản ứng hạt nhân, năng lượng tỏa/thu Q, phân rã phóng xạ và định tuổi C-14.',
      apiIds: ['fastnuclearquantum-computebindingenergy', 'fastnuclearquantum-computeradioactivedecay'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Tập trung vào vật lý lượng tử sơ cấp & hạt nhân chương trình THPT/Đại cương.',
  ],
  gaps: [
    'Chưa giải phương trình Schrödinger 2D/3D tổng quát cho hệ nhiều electron.',
  ],
  roadmap: [
    'Bổ sung ví dụ vẽ giản đồ mức năng lượng Bohr và đường cong phân rã phóng xạ bằng renderSvg.',
  ],
};
