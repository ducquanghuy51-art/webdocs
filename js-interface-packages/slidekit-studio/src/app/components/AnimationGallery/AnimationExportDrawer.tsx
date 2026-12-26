import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type {
  AnimationPreset,
  AnimationRuntimeConfig,
  AnimationTrigger,
} from '../../../lib';
import { buildAnimationExportSnippets } from './galleryUtils';

export interface AnimationExportDrawerProps {
  preset: AnimationPreset;
  config: AnimationRuntimeConfig;
  trigger: AnimationTrigger;
}

type ExportTabId = 'motion-block' | 'step-item' | 'helper' | 'mdx-json';

export function AnimationExportDrawer({
  preset,
  config,
  trigger,
}: AnimationExportDrawerProps) {
  const [activeTab, setActiveTab] = useState<ExportTabId>('motion-block');
  const [copied, setCopied] = useState<boolean>(false);

  const snippets = useMemo(
    () => buildAnimationExportSnippets(preset, config, trigger),
    [preset, config, trigger],
  );

  const { code, filename } = useMemo(() => {
    switch (activeTab) {
      case 'step-item':
        return { code: snippets.stepItemJsx, filename: 'StepRevealSlide.tsx' };
      case 'helper':
        return {
          code: snippets.specializedHelper,
          filename: snippets.specializedHelperFilename,
        };
      case 'mdx-json':
        return { code: snippets.mdxAndJson, filename: 'lecture-slide.mdx' };
      case 'motion-block':
      default:
        return { code: snippets.motionBlockJsx, filename: 'AnimatedObject.tsx' };
    }
  }, [activeTab, snippets]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const tabs: Array<{ id: ExportTabId; label: string }> = [
    { id: 'motion-block', label: 'SlideMotionBlock' },
    { id: 'step-item', label: 'SlideStepItem' },
    { id: 'helper', label: snippets.specializedHelperLabel.replace(/[<> /]/g, '') },
    { id: 'mdx-json', label: 'MDX / JSON' },
  ];

  return (
    <div className="space-y-3.5">
      <div>
        <h3 className="text-[12.5px] font-semibold text-zinc-950">
          Xuất mã tích hợp · {preset.name}
        </h3>
        <p className="text-[11px] text-zinc-500 mt-0.5">
          Mã nguồn tự động đồng bộ toàn bộ thông số tinh chỉnh, sẵn sàng dán vào React / Next.js MDX.
        </p>
      </div>

      {/* 4-Format Export Tabs */}
      <div
        role="tablist"
        aria-label="Chọn định dạng mã hoạt ảnh"
        className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200/70"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-anim-export-tab={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setCopied(false);
              }}
              className={`h-7 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap truncate ${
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

      {/* Dark Code Viewport with 1-Click Copy */}
      <div className="rounded-xl overflow-hidden border border-zinc-800 bg-[#0D1017] text-zinc-100">
        <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="truncate">{filename}</span>
          <button
            type="button"
            data-anim-copy-export
            onClick={handleCopy}
            className="h-6 px-2 inline-flex items-center gap-1 rounded bg-white/10 hover:bg-white/20 text-zinc-100 text-[11px] font-sans font-medium transition-colors shrink-0 whitespace-nowrap"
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
          data-anim-export-code
          className="p-3.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto text-sky-100"
        >
          <code>{code}</code>
        </pre>
      </div>

      {/* Print & Reduced-Motion Guarantee Note */}
      <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200/80 text-[11px] text-zinc-600 leading-relaxed">
        <span className="font-semibold text-zinc-900">Đảm bảo In PDF &amp; Truy cập:</span> Khi bật{' '}
        <code className="font-mono text-zinc-800">?print=1</code>, mọi{' '}
        <code className="font-mono text-zinc-800">&lt;SlideMotionBlock /&gt;</code> hiển thị tức thì ở{' '}
        <code className="font-mono text-zinc-800">opacity: 1</code>; với{' '}
        <code className="font-mono text-zinc-800">prefers-reduced-motion</code>, hiệu ứng tự hạ cấp
        về <code className="font-mono text-zinc-800">{preset.reducedMotionFallback}</code>.
      </div>
    </div>
  );
}
