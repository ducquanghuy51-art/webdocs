import { splitMdxSlides } from '../../lib';
import type { LiveDeckExample } from './live-decks';
import { computeIntegralGaussDeckData } from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.compute';
import { createIntegralGaussSlides } from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.interface';
import integralGaussComputeRaw from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.compute.ts?raw';
import integralGaussInterfaceRaw from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.interface.tsx?raw';
import integralGaussMdxRaw from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.mdx?raw';

import { computeDijkstraDeckData } from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.compute';
import { createDijkstraSlides } from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.interface';
import dijkstraComputeRaw from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.compute.ts?raw';
import dijkstraInterfaceRaw from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.interface.tsx?raw';
import dijkstraMdxRaw from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.mdx?raw';

import { computeImo2025P2DeckData } from '../../../examples/decks/imo-2025-p2/imo-2025-p2.compute';
import { createImo2025P2Slides } from '../../../examples/decks/imo-2025-p2/imo-2025-p2.interface';
import imo2025P2ComputeRaw from '../../../examples/decks/imo-2025-p2/imo-2025-p2.compute.ts?raw';
import imo2025P2InterfaceRaw from '../../../examples/decks/imo-2025-p2/imo-2025-p2.interface.tsx?raw';
import imo2025P2MdxRaw from '../../../examples/decks/imo-2025-p2/imo-2025-p2.mdx?raw';

import { computeQuangDienBohrDeckData } from '../../../examples/decks/quang-dien-bohr/quang-dien-bohr.compute';
import { createQuangDienBohrSlides } from '../../../examples/decks/quang-dien-bohr/quang-dien-bohr.interface';
import quangDienBohrComputeRaw from '../../../examples/decks/quang-dien-bohr/quang-dien-bohr.compute.ts?raw';
import quangDienBohrInterfaceRaw from '../../../examples/decks/quang-dien-bohr/quang-dien-bohr.interface.tsx?raw';
import quangDienBohrMdxRaw from '../../../examples/decks/quang-dien-bohr/quang-dien-bohr.mdx?raw';

import { computeCauTaoNguyenTuBohrDeckData } from '../../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.compute';
import { createCauTaoNguyenTuBohrSlides } from '../../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.interface';
import cauTaoBohrComputeRaw from '../../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.compute.ts?raw';
import cauTaoBohrInterfaceRaw from '../../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.interface.tsx?raw';
import cauTaoBohrMdxRaw from '../../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.mdx?raw';

function stripFrontmatterToBlocks(mdxDoc: string): string[] {
  const withoutFrontmatter = mdxDoc.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/u, '').trim();
  return splitMdxSlides(withoutFrontmatter).map((s) => s.trim());
}

export const LIVE_DECK_REGISTRY: LiveDeckExample[] = [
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
    createSlides: createIntegralGaussSlides,
    sources: {
      computeTs: integralGaussComputeRaw,
      interfaceTsx: integralGaussInterfaceRaw,
      mdxDocument: integralGaussMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(integralGaussMdxRaw),
    },
    getRuntimeOutput: () => computeIntegralGaussDeckData(),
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
    createSlides: createDijkstraSlides,
    sources: {
      computeTs: dijkstraComputeRaw,
      interfaceTsx: dijkstraInterfaceRaw,
      mdxDocument: dijkstraMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(dijkstraMdxRaw),
    },
    getRuntimeOutput: () => computeDijkstraDeckData(),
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
    createSlides: createImo2025P2Slides,
    sources: {
      computeTs: imo2025P2ComputeRaw,
      interfaceTsx: imo2025P2InterfaceRaw,
      mdxDocument: imo2025P2MdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(imo2025P2MdxRaw),
    },
    getRuntimeOutput: () => {
      const { svg: _svg, ...summary } = computeImo2025P2DeckData();
      return summary;
    },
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
    createSlides: createQuangDienBohrSlides,
    sources: {
      computeTs: quangDienBohrComputeRaw,
      interfaceTsx: quangDienBohrInterfaceRaw,
      mdxDocument: quangDienBohrMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(quangDienBohrMdxRaw),
    },
    getRuntimeOutput: () => {
      const { svg: _svg, ...summary } = computeQuangDienBohrDeckData();
      return summary;
    },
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
    createSlides: createCauTaoNguyenTuBohrSlides,
    sources: {
      computeTs: cauTaoBohrComputeRaw,
      interfaceTsx: cauTaoBohrInterfaceRaw,
      mdxDocument: cauTaoBohrMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(cauTaoBohrMdxRaw),
    },
    getRuntimeOutput: () => {
      const { svg: _svg, ...summary } = computeCauTaoNguyenTuBohrDeckData();
      return summary;
    },
  },
];

export function getRegisteredLiveDeckById(id?: string): LiveDeckExample | undefined {
  if (!id) return LIVE_DECK_REGISTRY[0];
  return LIVE_DECK_REGISTRY.find((d) => d.id === id) ?? LIVE_DECK_REGISTRY[0];
}
