import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { TransitionPreset, TransitionRuntimeConfig } from '../../../lib';
import { buildTransitionExportSnippets } from './galleryUtils';

export interface TransitionExportDrawerProps {
  preset: TransitionPreset;
  config: TransitionRuntimeConfig;
}

type ExportFormat = 'mdx' | 'jsx' | 'json';

export function TransitionExportDrawer({ preset, config }: TransitionExportDrawerProps) {
  const [format, setFormat] = useState<ExportFormat>('mdx');
  const [copied, setCopied] = useState<boolean>(false);

  const snippets = useMemo(
    () => buildTransitionExportSnippets(preset, config),
    [preset, config],
  );

  const activeCode =
    format === 'mdx'
      ? snippets.mdxFrontmatter
      : format === 'jsx'
        ? snippets.jsxDeck
        : snippets.jsonConfig;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-3.5">
      <div>
        <h3 className="text-[12.5px] font-semibold text-zinc-950">
          Xuất mã tích hợp · {preset.name}
        </h3>
        <p className="text-[11px] text-zinc-500 mt-0.5">
          Tự động đồng bộ toàn bộ thông số từ tab Tinh chỉnh để dán trực tiếp vào dự án Next.js / MDX.
        </p>
      </div>

      {/* Format Tabs */}
      <div
        role="tablist"
        aria-label="Định dạng mã xuất"
        className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200/70"
      >
        {(
          [
            { id: 'mdx', label: 'MDX Frontmatter' },
            { id: 'jsx', label: 'JSX <SlideDeck />' },
            { id: 'json', label: 'JSON Config' },
          ] as Array<{ id: ExportFormat; label: string }>
        ).map((tab) => {
          const active = format === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-export-tab={tab.id}
              onClick={() => {
                setFormat(tab.id);
                setCopied(false);
              }}
              className={`h-7 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-zinc-950 shadow-xs font-semibold'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Code Block with 1-Click Copy */}
      <div className="rounded-xl overflow-hidden border border-zinc-800 bg-[#0D1017] text-zinc-100">
        <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>
            {format === 'mdx'
              ? 'deck.mdx'
              : format === 'jsx'
                ? 'PresentationPage.tsx'
                : 'transition-config.json'}
          </span>
          <button
            type="button"
            data-copy-export
            onClick={handleCopy}
            className="h-6 px-2 inline-flex items-center gap-1 rounded bg-white/10 hover:bg-white/20 text-zinc-100 text-[11px] font-sans font-medium transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                Đã sao chép
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Sao chép
              </>
            )}
          </button>
        </div>
        <pre
          data-export-code
          className="p-3.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto text-sky-100"
        >
          <code>{activeCode}</code>
        </pre>
      </div>

      {/* Per-slide override tip */}
      <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200/80 text-[11px] text-zinc-600 leading-relaxed">
        <span className="font-semibold text-zinc-900">Gợi ý ghi đè từng slide:</span> Truyền{' '}
        <code className="font-mono text-zinc-800">transition=&quot;{preset.id}&quot;</code> vào{' '}
        <code className="font-mono text-zinc-800">&lt;SlideTransitionStageRenderer /&gt;</code> hoặc dùng{' '}
        <code className="font-mono text-zinc-800">?print=1</code> để tự động tắt chuyển cảnh khi in PDF.
      </div>
    </div>
  );
}
