export default {
  supported: [
    {
      id: 'mech-kinematics',
      title: 'Động học, Ném xiên & Chuyển động tròn',
      summary: 'Chuyển động thẳng biến đổi đều, rơi tự do, ném ngang/ném xiên, chuyển động tương đối.',
      apiIds: ['fastmechanicdynamics-createbody', 'fastmechanicdynamics-solveprojectilemotion', 'fastmechanicdynamics-buildscene'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'mech-dynamics',
      title: 'Động lực học, Công–Năng lượng, Va chạm & Vật rắn',
      summary: 'Định luật II Newton, mặt phẳng nghiêng, ròng rọc, mô-men quán tính, va chạm đàn hồi/mềm.',
      apiIds: [],
      outputs: ['number', 'svg', 'scene-ir'],
    },
    {
      id: 'mech-waves',
      title: 'Dao động điều hòa, Con lắc & Sóng cơ',
      summary: 'Dao động tắt dần/cưỡng bức, giao thoa sóng, sóng dừng và hiệu ứng Doppler.',
      apiIds: [],
      outputs: ['number', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Mô phỏng cơ học cổ điển 2D; hệ nhiều vật giải bằng hệ phương trình tuyến tính/tích phân số xác định.',
  ],
  gaps: [
    'Chưa hỗ trợ động lực học chất lưu (CFD) hay cơ học tương đối tính.',
  ],
  roadmap: [
    'Bổ sung thêm nhiều ví dụ vẽ hình quỹ đạo ném xiên, giản đồ lực & sóng dừng bằng buildScene + renderSvg.',
  ],
};
