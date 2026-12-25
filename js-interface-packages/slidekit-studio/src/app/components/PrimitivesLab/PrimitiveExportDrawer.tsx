import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { PrimitiveRegistryEntry } from '../../../lib/primitives/shared/types';
import { buildPrimitiveExportFormats } from './labUtils';

type ExportFormatTab = 'jsx' | 'mdx' | 'json' | 'nextjs';

export interface PrimitiveExportDrawerProps {
  entry: PrimitiveRegistryEntry<any>;
  effectiveProps: Record<string, unknown>;
  pairedAnimation?: string;
}

const FORMAT_TABS: Array<{ id: ExportFormatTab; label: string }> = [
  { id: 'jsx', label: 'React JSX' },
  { id: 'mdx', label: 'Slide MDX' },
  { id: 'json', label: 'Data JSON' },
  { id: 'nextjs', label: 'Next.js' },
];

export function PrimitiveExportDrawer({
  entry,
  effectiveProps,
  pairedAnimation,
}: PrimitiveExportDrawerProps) {
  const [format, setFormat] = useState<ExportFormatTab>('jsx');
  const [copied, setCopied] = useState<boolean>(false);

  const snippets = useMemo(
    () => buildPrimitiveExportFormats(entry, effectiveProps, pairedAnimation),
    [entry, effectiveProps, pairedAnimation],
  );
  const activeCode = snippets[format];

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
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-zinc-900 truncate">{entry.componentName}</h3>
          <p className="text-[11.5px] text-zinc-500 leading-snug mt-0.5">
            Đã ánh xạ sẵn trong <code className="font-mono text-zinc-700">slideMdxComponents</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`h-7 px-2.5 rounded-md border text-[11.5px] font-medium inline-flex items-center gap-1.5 shrink-0 transition-colors ${
            copied
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Đã sao chép' : 'Sao chép'}
        </button>
      </div>

      <div role="tablist" aria-label="Định dạng xuất mã Primitive" className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-zinc-100">
        {FORMAT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={format === tab.id}
            onClick={() => setFormat(tab.id)}
            className={`h-7 rounded-md text-[11px] font-medium transition-colors ${
              format === tab.id
                ? 'bg-white text-zinc-950 shadow-xs font-semibold'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-950 text-zinc-100 overflow-hidden">
        <div className="px-3 py-1.5 border-b border-zinc-800 flex items-center justify-between text-[10.5px] font-mono text-zinc-400">
          <span>
            {format === 'jsx'
              ? `${entry.componentName}.tsx`
              : format === 'mdx'
                ? `slide-${entry.id}.mdx`
                : format === 'json'
                  ? `${entry.id}.data.json`
                  : `${entry.componentName}Slide.tsx`}
          </span>
          <span className="tabular-nums">{activeCode.split('\n').length} dòng</span>
        </div>
        <pre className="p-3 text-[11.5px] font-mono leading-[1.55] overflow-x-auto max-h-[360px] overflow-y-auto">
          <code>{activeCode}</code>
        </pre>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 space-y-1.5 text-[11.5px]">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500">Bề mặt khuyên dùng</span>
          <span className="font-mono text-zinc-800 capitalize">{entry.recommendedSurfaces.join(' · ')}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-zinc-500">Tích hợp Engine</span>
          <span className="font-mono text-zinc-800">
            {[
              entry.supportsStepSync ? 'StepContext' : null,
              entry.supportsMotionLineDraw ? 'SvgPathDraw' : null,
              entry.supportsMagicMove ? 'MagicMove' : null,
            ]
              .filter(Boolean)
              .join(' · ') || 'Static Vector'}
          </span>
        </div>
      </div>
    </div>
  );
}
