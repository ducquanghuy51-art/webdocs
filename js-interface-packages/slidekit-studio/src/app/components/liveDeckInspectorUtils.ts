import type { DeckMdxBundle, LiveDeckExample } from '../data/live-decks';

export type InspectorTabId = 'compute' | 'interface' | 'mdx' | 'runtime';

export interface InspectorTabMeta {
  id: InspectorTabId;
  label: string;
}

export const INSPECTOR_TABS: InspectorTabMeta[] = [
  { id: 'compute', label: 'js-compute' },
  { id: 'interface', label: 'js-interface' },
  { id: 'mdx', label: 'MDX' },
  { id: 'runtime', label: 'Runtime' },
];

export function findMatchingCodeLines(code: string, query: string): number[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const lines = code.split('\n');
  const matches: number[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].toLowerCase().includes(needle)) {
      matches.push(i + 1);
    }
  }
  return matches;
}

export function formatRuntimeOutputJson(
  deck: LiveDeckExample,
  slideIndex: number,
): string {
  try {
    const output = deck.getRuntimeOutput(slideIndex);
    if (output === undefined) {
      return '// Không có dữ liệu đầu ra runtime cho slide này.';
    }
    return JSON.stringify(output, null, 2);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ error: message }, null, 2);
  }
}

export interface ResolvedInspectorContent {
  code: string;
  filename: string;
  language: string;
}

export function resolveInspectorContent({
  deck,
  mdxData,
  tab,
  scope,
  slideIndex,
}: {
  deck: LiveDeckExample;
  mdxData: DeckMdxBundle;
  tab: InspectorTabId;
  scope: 'slide' | 'full';
  slideIndex: number;
}): ResolvedInspectorContent {
  const maxIndex = Math.max(0, mdxData.slideBlocks.length - 1);
  const clampedIndex = Math.max(0, Math.min(slideIndex, maxIndex));

  if (tab === 'compute') {
    return {
      code:
        deck.sources.computeTs.trimEnd() ||
        '// Ví dụ này không sử dụng mã tính toán js-compute-packages.',
      filename: `${deck.id}.compute.ts`,
      language: 'typescript',
    };
  }

  if (tab === 'interface') {
    return {
      code:
        deck.sources.interfaceTsx.trimEnd() ||
        '// Chưa có mã giao diện js-interface-packages.',
      filename: `${deck.id}.interface.tsx`,
      language: 'tsx',
    };
  }

  if (tab === 'runtime') {
    return {
      code: formatRuntimeOutputJson(deck, clampedIndex),
      filename: `${deck.id}-slide-${String(clampedIndex + 1).padStart(2, '0')}.output.json`,
      language: 'json',
    };
  }

  // tab === 'mdx'
  if (scope === 'full') {
    return {
      code: mdxData.fullDocument.trimEnd(),
      filename: `${deck.id}.deck.mdx`,
      language: 'tsx',
    };
  }

  const slideBlock = mdxData.slideBlocks[clampedIndex] ?? '';
  const slideMeta = deck.slideMeta[clampedIndex];
  const headerComment = slideMeta
    ? `{/* Slide ${String(clampedIndex + 1).padStart(2, '0')} / ${String(mdxData.slideBlocks.length).padStart(2, '0')} · ${slideMeta.label} */}\n`
    : '';

  return {
    code: `${headerComment}${slideBlock}`.trimEnd(),
    filename: `${deck.id}-slide-${String(clampedIndex + 1).padStart(2, '0')}.mdx`,
    language: 'tsx',
  };
}
