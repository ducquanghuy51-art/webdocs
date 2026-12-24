export default {
  supported: [
    {
      id: 'em-electrostatics',
      title: 'Tĩnh điện học, Điện trường & Tụ điện',
      summary: 'Định luật Coulomb, cường độ điện trường, điện thế, tụ phẳng & ghép bộ tụ.',
      apiIds: ['fastelectromagnetics-createpointcharge', 'fastelectromagnetics-computecoulombforce', 'fastelectromagnetics-buildscene'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
    {
      id: 'em-circuits',
      title: 'Mạch điện DC/AC, Điện phân & Cảm ứng điện từ',
      summary: 'Định luật Ohm toàn mạch, cầu Wheatstone, mạch RLC xoay chiều, máy phát điện, máy biến áp & sóng EM.',
      apiIds: [],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Mạch xoay chiều phân tích ở chế độ xác lập hình sin (phasor/complex impedance).',
  ],
  gaps: [
    'Chưa hỗ trợ mô phỏng trường điện từ 3D (FDTD) hay mạch phi tuyến transistor/diode.',
  ],
  roadmap: [
    'Bổ sung ví dụ vẽ giản đồ vectơ RLC, đường sức điện trường & sơ đồ mạch cầu bằng renderSvg.',
  ],
};
