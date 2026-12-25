import { splitMdxSlides } from '../../lib/slide/compiler/parser/splitMdxSlides';
import { LIVE_DECK_INDEX } from './live-deck-index';
import type { LiveDeckExample, LiveDeckInfo } from './live-decks';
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

function attachDeck(
  id: string,
  runtime: Omit<LiveDeckExample, keyof LiveDeckInfo>,
): LiveDeckExample {
  const info = LIVE_DECK_INDEX.find((deck) => deck.id === id);
  if (!info) throw new Error(`Live deck "${id}" chưa có trong live-deck-index.ts.`);
  return { ...info, ...runtime };
}

/** Bản đầy đủ của các deck, kéo theo gói tính toán; giao diện nhẹ chỉ dùng `LIVE_DECK_INDEX`. */
export const LIVE_DECK_REGISTRY: LiveDeckExample[] = [
  attachDeck('tich-phan-gauss', {
    createSlides: createIntegralGaussSlides,
    sources: {
      computeTs: integralGaussComputeRaw,
      interfaceTsx: integralGaussInterfaceRaw,
      mdxDocument: integralGaussMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(integralGaussMdxRaw),
    },
    getRuntimeOutput: () => computeIntegralGaussDeckData(),
  }),
  attachDeck('dijkstra-fastgraph', {
    createSlides: createDijkstraSlides,
    sources: {
      computeTs: dijkstraComputeRaw,
      interfaceTsx: dijkstraInterfaceRaw,
      mdxDocument: dijkstraMdxRaw,
      slideMdxBlocks: stripFrontmatterToBlocks(dijkstraMdxRaw),
    },
    getRuntimeOutput: () => computeDijkstraDeckData(),
  }),
  attachDeck('imo-2025-p2', {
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
  }),
  attachDeck('quang-dien-bohr', {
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
  }),
  attachDeck('cau-tao-nguyen-tu-bohr', {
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
  }),
];

export function getRegisteredLiveDeckById(id?: string): LiveDeckExample | undefined {
  if (!id) return LIVE_DECK_REGISTRY[0];
  return LIVE_DECK_REGISTRY.find((d) => d.id === id) ?? LIVE_DECK_REGISTRY[0];
}
