import type { LiveDeckInfo } from './live-decks';

export const LIVE_DECK_INDEX: LiveDeckInfo[] = [
  {
    id: 'tich-phan-gauss',
    shortLabel: 'Tích phân Gauss',
    title: 'Tích phân Xác định trên Đường cong Chuẩn Gauss',
    subject: 'math',
    subjectLabel: 'Toán · Giải tích (fastcalc + faststats)',
    packagesUsed: ['fastcalc', 'faststats', 'lib'],
    summary:
      'Tính tích phân xác định và chiều cao trung bình trên [-1, 1] trực tiếp từ fastcalc & faststats.',
    stepHint: 'Nhấn → hoặc Space để mở từng phần công thức và bảng chú thích',
    slideCount: 1,
    slideMeta: [
      {
        id: 'int-gauss-01',
        label: 'Tích phân Gauss trên [-1, 1]',
        purpose: 'function-analysis',
        styleTag: 'FunctionAnalysisEditorial · fastcalc + faststats',
      },
    ],
  },
  {
    id: 'dijkstra-fastgraph',
    shortLabel: 'Dijkstra Đồ thị',
    title: 'Thuật toán Dijkstra Tìm Đường đi Ngắn nhất',
    subject: 'cs',
    subjectLabel: 'Tin học · Đồ thị (fastgraph)',
    packagesUsed: ['fastgraph', 'lib'],
    summary:
      'Truy vết từng bước thuật toán Dijkstra từ A đến E và dựng SVG đồ thị bằng fastgraph.',
    stepHint: 'Nhấn → hoặc Space để chạy từng bước truy vết thuật toán Dijkstra',
    slideCount: 1,
    slideMeta: [
      {
        id: 'algo-dijkstra-01',
        label: 'Truy vết Dijkstra A → E',
        purpose: 'algorithm-trace',
        styleTag: 'AlgorithmTraceEditorial · fastgraph',
      },
    ],
  },
  {
    id: 'imo-2025-p2',
    shortLabel: 'IMO 2025 · Bài 2',
    title: 'Hình học IMO 2025 Bài 2 — Tiếp tuyến qua Trực tâm H',
    subject: 'math',
    subjectLabel: 'Toán · Hình học Olympic (fastgeo)',
    packagesUsed: ['fastgeo', 'lib'],
    summary:
      'Dựng hình chính xác bài toán IMO 2025 Bài 2 và kiểm chứng tính tiếp xúc isTangent(ℓ_H, (BEF)) bằng fastgeo.',
    stepHint: 'Kiểm tra tọa độ các điểm A, B, C, D, P, E, F, H và isTangentVerified ở thẻ Đầu ra Runtime',
    slideCount: 1,
    slideMeta: [
      {
        id: 'imo-2025-p2-01',
        label: 'IMO 2025 Bài 2 (fastgeo)',
        purpose: 'visual-spotlight',
        styleTag: 'VisualSpotlightEditorial · fastgeo',
      },
    ],
  },
  {
    id: 'quang-dien-bohr',
    shortLabel: 'Quang điện & Bohr',
    title: 'Mức Năng lượng Bohr & Hiệu ứng Quang điện',
    subject: 'physics',
    subjectLabel: 'Vật lý · Lượng tử & Nguyên tử (fastnuclearquantum)',
    packagesUsed: ['fastnuclearquantum', 'lib'],
    summary:
      'Tính mức năng lượng dừng Bohr, vạch Hα (Balmer) và động năng cực đại quang điện trên Cs bằng fastnuclearquantum.',
    stepHint: 'Kiểm tra các thông số Bohr & quang điện và SVG SceneIR ở thẻ Đầu ra Runtime',
    slideCount: 1,
    slideMeta: [
      {
        id: 'quang-dien-bohr-01',
        label: 'Mức Năng lượng Bohr & Quang điện',
        purpose: 'visual-spotlight',
        styleTag: 'VisualSpotlightEditorial · fastnuclearquantum',
      },
    ],
  },
  {
    id: 'cau-tao-nguyen-tu-bohr',
    shortLabel: 'Nguyên tử Bohr (Mg)',
    title: 'Cấu hình Electron & Mô hình Bohr: Mg (Z = 12)',
    subject: 'chemistry',
    subjectLabel: 'Hóa học · Cấu tạo Nguyên tử (fastgeneralchemistry)',
    packagesUsed: ['fastgeneralchemistry', 'lib'],
    summary:
      'Tính cấu hình electron, định vị Bảng tuần hoàn và dựng sơ đồ lớp vỏ Bohr cho Mg (Z = 12) bằng fastgeneralchemistry.',
    stepHint: 'Kiểm tra các thông số cấu hình electron và SVG SceneIR ở thẻ Đầu ra Runtime',
    slideCount: 1,
    slideMeta: [
      {
        id: 'cau-tao-nguyen-tu-bohr-01',
        label: 'Mô hình Bohr Mg (Z = 12)',
        purpose: 'visual-spotlight',
        styleTag: 'VisualSpotlightEditorial · fastgeneralchemistry',
      },
    ],
  },
];
