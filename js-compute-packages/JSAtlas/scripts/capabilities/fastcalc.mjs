export default {
  supported: [
    {
      id: 'calc-exact',
      title: 'Số học hữu tỷ & Biểu thức chính xác',
      summary: 'BigRatMath, rút gọn căn thức, khai triển đa thức, tập khoảng và giá trị chính xác.',
      apiIds: ['fastcalc-bigratmath', 'fastcalc-simplifyradical', 'fastcalc-evaluateexact', 'fastcalc-createintervalset'],
      outputs: ['number', 'svg'],
    },
    {
      id: 'calc-analysis',
      title: 'Giải tích 1 biến: Đạo hàm, Bảng biến thiên & Tích phân',
      summary: 'Tính đạo hàm, tiếp tuyến, bảng biến thiên, tích phân xác định, Taylor, chuỗi số & Fourier.',
      apiIds: ['fastcalc-computederivative', 'fastcalc-computevariationtable', 'fastcalc-computeintegral', 'fastcalc-computetaylor'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'calc-equations',
      title: 'Phương trình, Bất phương trình & Quy hoạch tuyến tính 2D',
      summary: 'Giải phương trình, hệ phương trình, lượng giác và miền nghiệm 2D.',
      apiIds: ['fastcalc-solveequation', 'fastcalc-solveinequality', 'fastcalc-solvetrigequation', 'fastcalc-solvelinearprogram2d'],
      outputs: ['number', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Tập trung vào giải tích hàm 1 biến thực y = f(x) và hình giải tích 2D.',
    'Một số hàm giải tích phức tạp sử dụng phương pháp số xác định (adaptive Simpson / RK4) kèm sai số kiểm soát.',
  ],
  gaps: [
    'Chưa hỗ trợ giải tích hàm nhiều biến (tích phân bội 2/3, gradient vector trường 3D).',
    'Chưa hỗ trợ giải phương trình vi phân đạo hàm riêng (PDE).',
  ],
  roadmap: [
    'Mở rộng ví dụ vẽ hình SceneIR/SVG cho chuỗi Taylor, Fourier, miền nghiệm quy hoạch tuyến tính.',
    'Bổ sung helper đạo hàm riêng & mặt cong 3D cơ bản.',
  ],
};
