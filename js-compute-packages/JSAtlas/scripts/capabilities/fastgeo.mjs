export default {
  supported: [
    {
      id: 'geo-2d',
      title: 'Hình học phẳng 2D & Tâm tam giác',
      summary: 'Điểm, đường thẳng, đường tròn, tam giác, giao điểm, tiếp tuyến, 12+ tâm đặc biệt & đường tròn Olympic.',
      apiIds: ['fastgeo-createpoint', 'fastgeo-createtriangle', 'fastgeo-createtrianglecenter', 'fastgeo-intersectlinecircle'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
    {
      id: 'geo-conic',
      title: 'Đường Conic & Phép biến hình',
      summary: 'Elip, Hypebol, Parabol, tiêu điểm, tiệm cận, đường chuẩn và phép dời hình / vị tự / nghịch đảo.',
      apiIds: ['fastgeo-createconic', 'fastgeo-computeconicfoci', 'fastgeo-reflect', 'fastgeo-rotate'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
    {
      id: 'geo-3d',
      title: 'Hình học không gian Oxyz',
      summary: 'Đường thẳng 3D, mặt phẳng, mặt cầu, khoảng cách và góc trong không gian chiếu 2D.',
      apiIds: ['fastgeo-createline3d', 'fastgeo-createplane', 'fastgeo-createsphere', 'fastgeo-intersectplanes'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Hình không gian Oxyz xuất ra hình chiếu trục đo 2D trên SceneIR (không phải WebGL tương tác xoay tự do).',
  ],
  gaps: [
    'Chưa hỗ trợ đa diện tổng quát (mesh STL/OBJ) hay hình học vi phân đường cong tham số 3D.',
  ],
  roadmap: [
    'Chuẩn hóa thêm các scene minh họa mặt cầu/khối đa diện cắt bởi mặt phẳng cho Slide & Video.',
  ],
};
