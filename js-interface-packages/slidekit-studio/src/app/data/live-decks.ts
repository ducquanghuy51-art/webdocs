import type { ReactNode } from 'react';
import { buildMdxDeckDocument, extractSlideMdxBlocks } from './deck-mdx';

export type LiveDeckSubject = 'math' | 'physics' | 'chemistry' | 'cs' | 'general';

export type LiveDeckPackageBadge =
  | 'fastcalc'
  | 'fastgeo'
  | 'fastgraph'
  | 'faststats'
  | 'fastmechanicdynamics'
  | 'fastthermodynamics'
  | 'fastelectromagnetics'
  | 'fastnuclearquantum'
  | 'fastgeneralchemistry'
  | 'fastinorganicchemistry'
  | 'fastorganicchemistry'
  | 'fastappliedchemistry'
  | 'lib';

export const LIVE_DECK_SUBJECT_LABELS: Record<LiveDeckSubject, string> = {
  math: 'Toán',
  physics: 'Lý',
  chemistry: 'Hóa',
  cs: 'Tin',
  general: 'Tổng hợp',
};

export interface LiveDeckSlideInfo {
  id: string;
  label: string;
  purpose: string;
  styleTag?: string;
}

export interface LiveDeckSources {
  /** Toàn bộ mã nguồn tính toán thuần túy dùng js-compute-packages */
  computeTs: string;
  /** Toàn bộ mã nguồn React lắp ghép giao diện SlideKit 1280×720 */
  interfaceTsx: string;
  /** Tài liệu MDX hoàn chỉnh (có thể kèm frontmatter và ---) */
  mdxDocument: string;
  /** Khối MDX từng slide nếu muốn hiển thị riêng theo Slide i/N */
  slideMdxBlocks?: string[];
}

/** Phần nhẹ của một deck, đủ cho thư viện, tìm kiếm và thanh điều hướng. */
export interface LiveDeckInfo {
  id: string;
  shortLabel: string;
  title: string;
  subject: LiveDeckSubject;
  subjectLabel: string;
  packagesUsed: LiveDeckPackageBadge[];
  summary: string;
  stepHint: string;
  slideCount: number;
  slideMeta: LiveDeckSlideInfo[];
}

export interface LiveDeckExample extends LiveDeckInfo {
  /** Hàm tạo các ReactNode slide thực tế từ compute + interface */
  createSlides: () => ReactNode[];
  /** Nguồn code thật (khuyến nghị import qua ?raw từ file nguồn thực thi) */
  sources: LiveDeckSources;
  /** Dữ liệu đầu ra tính toán tại runtime theo từng slide để đối chiếu */
  getRuntimeOutput: (slideIndex: number) => unknown;
}

export interface DeckMdxBundle {
  slideBlocks: string[];
  fullDocument: string;
}

/**
 * Danh sách ví dụ Live Deck Demo theo hợp đồng mới (hiện đang trống,
 * sẵn sàng nạp các ví dụ chuẩn mực ở Giai đoạn 4).
 */
export const LIVE_DECK_EXAMPLES: LiveDeckExample[] = [];

export function getLiveDeckById(id?: string): LiveDeckExample | undefined {
  if (!id) return LIVE_DECK_EXAMPLES[0];
  return LIVE_DECK_EXAMPLES.find((d) => d.id === id) ?? LIVE_DECK_EXAMPLES[0];
}

/**
 * Sinh cặp dữ liệu MDX theo từng slide và toàn bộ deck cho một `LiveDeckExample`.
 */
export function getLiveDeckMdxData(
  deck: LiveDeckExample,
  transition?: string,
): DeckMdxBundle {
  const slideBlocks =
    deck.sources.slideMdxBlocks && deck.sources.slideMdxBlocks.length > 0
      ? deck.sources.slideMdxBlocks
      : extractSlideMdxBlocks(deck.createSlides());

  const fullDocument = deck.sources.mdxDocument.trim()
    ? deck.sources.mdxDocument
    : buildMdxDeckDocument(
        {
          title: deck.title,
          deckId: deck.id,
          subject: deck.subjectLabel,
          transition,
        },
        slideBlocks,
      );

  return { slideBlocks, fullDocument };
}
