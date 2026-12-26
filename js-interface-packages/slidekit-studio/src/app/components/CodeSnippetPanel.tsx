import { useState } from 'react';
import { Check, Copy, Scissors } from 'lucide-react';
import type { SlideRegistryEntry } from '../../lib/core/types';
import { splitMdxSlides } from '../../lib/slide/compiler/parser/splitMdxSlides';
const SAMPLE_MULTI_SLIDE_MDX = `<LessonIntroEditorial
  lessonNumber="Bài 1"
  courseLabel="SlideKit MDX"
  title="Giới thiệu Bài giảng"
  subtitle="Tách slide tự động bằng dấu ---"
  objectives={["Viết được một bộ slide bằng MDX"]}
/>

---

<ConceptDefinitionEditorial
  title="Hàm số liên tục"
  statement="Hàm số y = f(x) liên tục tại x₀ nếu giới hạn của f(x) khi x tiến đến x₀ bằng f(x₀)."
/>`;

export interface CodeSnippetPanelProps {
  entry: SlideRegistryEntry<any>;
  currentProps: Record<string, any>;
}

type CodeTab = 'mdx' | 'jsx' | 'splitter';

export function CodeSnippetPanel({ entry, currentProps }: CodeSnippetPanelProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('mdx');
  const [copied, setCopied] = useState<boolean>(false);
  const [splitterInput, setSplitterInput] = useState<string>(SAMPLE_MULTI_SLIDE_MDX);

  const mdxCode = entry.buildMdxSnippet(currentProps);
  const jsxCode = entry.buildJsxSnippet(currentProps);
  const displayedCode = activeTab === 'mdx' ? mdxCode : jsxCode;
  const parsedSlides = splitMdxSlides(splitterInput);

  const handleCopy = async () => {
    const textToCopy = activeTab === 'splitter' ? splitterInput : displayedCode;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-zinc-50 p-6 overflow-y-auto">
      <div className="max-w-[920px] w-full mx-auto flex flex-col gap-4">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Định dạng mã nguồn"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-200/75"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mdx'}
              onClick={() => setActiveTab('mdx')}
              className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                activeTab === 'mdx'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              MDX Slide
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'jsx'}
              onClick={() => setActiveTab('jsx')}
              className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                activeTab === 'jsx'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              JSX / TSX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'splitter'}
              onClick={() => setActiveTab('splitter')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                activeTab === 'splitter'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              splitMdxSlides
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 text-white text-[12.5px] font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Đã sao chép
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Sao chép mã
              </>
            )}
          </button>
        </div>

        {/* Code surface */}
        {activeTab !== 'splitter' ? (
          <div className="rounded-xl border border-zinc-200 overflow-hidden bg-zinc-950 text-zinc-100">
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[12px] text-zinc-400 font-mono">
              <span>
                {activeTab === 'mdx'
                  ? `deck/${entry.style}.mdx`
                  : `slides/${entry.componentName}Demo.tsx`}
              </span>
              <span className="text-zinc-500">Đồng bộ trực tiếp với Props Inspector</span>
            </div>
            <pre className="p-5 overflow-x-auto text-[13px] leading-[1.68] font-mono text-zinc-200">
              <code>{displayedCode}</code>
            </pre>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-4 py-2.5 border-b border-zinc-200 flex items-center justify-between text-[12px] text-zinc-600">
                <span className="font-mono font-medium">Nguồn MDX (ngăn cách bằng ---)</span>
                <span className="text-zinc-400">Bỏ qua --- trong code block</span>
              </div>
              <label htmlFor="mdx-splitter-input" className="sr-only">
                Nhập chuỗi MDX để tách slide
              </label>
              <textarea
                id="mdx-splitter-input"
                value={splitterInput}
                onChange={(e) => setSplitterInput(e.target.value)}
                rows={16}
                className="w-full p-4 font-mono text-[12.5px] leading-[1.6] text-zinc-800 bg-white focus:outline-none resize-y"
              />
            </div>

            <div className="flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-4 py-2.5 border-b border-zinc-200 flex items-center justify-between text-[12px] text-zinc-600">
                <span className="font-medium">Kết quả splitMdxSlides()</span>
                <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                  {parsedSlides.length} slides
                </span>
              </div>
              <div className="p-4 space-y-3 max-h-[420px] overflow-y-auto bg-zinc-50/70">
                {parsedSlides.map((chunk, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-zinc-200 bg-white overflow-hidden"
                  >
                    <div className="px-3 py-1.5 border-b border-zinc-100 bg-zinc-50 flex items-center justify-between text-[11.5px] font-mono text-zinc-500 tabular-nums">
                      <span>Slide #{idx + 1}</span>
                      <span>{chunk.split('\n').length} dòng</span>
                    </div>
                    <pre className="p-3 font-mono text-[11.5px] leading-[1.55] text-zinc-700 overflow-x-auto max-h-[140px]">
                      <code>{chunk}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Next.js App Router integration note */}
        <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-[12.5px] text-zinc-600 leading-relaxed flex flex-wrap items-center justify-between gap-2">
          <span>
            Nhúng trực tiếp trong Next.js App Router bằng{' '}
            <code className="font-mono text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
              useMDXComponents()
            </code>{' '}
            từ{' '}
            <code className="font-mono text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
              src/lib/slide/compiler/assets/mdx-components.tsx
            </code>
            .
          </span>
          <span className="font-mono text-[11.5px] text-zinc-400">{entry.sourcePath}</span>
        </div>
      </div>
    </div>
  );
}
