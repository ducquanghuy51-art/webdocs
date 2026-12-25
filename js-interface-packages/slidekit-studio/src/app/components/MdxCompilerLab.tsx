import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StudioCompilerWorkbench } from '@webdocs/studio-shell';
import {
  CANONICAL_COMPILER_FILENAME,
  CANONICAL_COMPILER_SAMPLE_MDX,
  parseCanonicalCompilerMdx,
} from '@webdocs/domain-visuals/templates';
import { Printer } from 'lucide-react';
import nextjsAdapterMarkdown from '../../../docs/nextjs-adapter/README.md?raw';
import {
  SlideDeck,
  SlideLessonIntroTemplate,
  compileMdxDeck,
  renderCompiledMdxSlides,
  slideMdxComponents,
  type CompiledMdxDeck,
} from '../../lib';

export interface MdxCompilerLabProps {
  initialSource?: string;
}

export function MdxCompilerLab({ initialSource }: MdxCompilerLabProps = {}) {
  const [source, setSource] = useState<string>(initialSource ?? CANONICAL_COMPILER_SAMPLE_MDX);
  const [activeTab, setActiveTab] = useState<'live' | 'nextjs'>('live');
  const [compiledDeck, setCompiledDeck] = useState<CompiledMdxDeck | null>(null);
  const [compiling, setCompiling] = useState<boolean>(true);
  const [printMode, setPrintMode] = useState<boolean>(false);
  const [copiedAdapter, setCopiedAdapter] = useState<boolean>(false);
  const [copiedSource, setCopiedSource] = useState<boolean>(false);

  const parsedCanonical = useMemo(() => parseCanonicalCompilerMdx(source), [source]);

  useEffect(() => {
    if (initialSource !== undefined) {
      setSource(initialSource);
      setActiveTab('live');
    }
  }, [initialSource]);

  useEffect(() => {
    let cancelled = false;
    setCompiling(true);

    const timer = window.setTimeout(() => {
      void compileMdxDeck(source).then((result) => {
        if (cancelled) return;
        setCompiledDeck(result);
        setCompiling(false);
      });
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [source]);

  const mdxComponents = useMemo(() => {
    const fm = parsedCanonical.frontmatter;
    const LessonIntroAdapter = (props: { objectives?: ReadonlyArray<string | { id: string; title: string; description?: string }> }) => {
      const normalizedObjectives = (props.objectives ?? parsedCanonical.objectives).map((item, idx) =>
        typeof item === 'string'
          ? { id: `obj-${idx + 1}`, title: item, description: '' }
          : { id: item.id, title: item.title, description: item.description ?? '' },
      );
      return (
        <SlideLessonIntroTemplate
          theme={fm.theme}
          lessonNumber={fm.lessonNumber}
          seriesLabel={fm.eyebrow}
          subject={fm.courseLabel}
          title={fm.title}
          subtitle={fm.subtitle}
          instructor={fm.instructor}
          duration={fm.durationLabel}
          course={fm.courseLabel}
          objectives={normalizedObjectives}
        />
      );
    };
    return {
      ...slideMdxComponents,
      LessonIntro: LessonIntroAdapter,
      SlideLessonIntroTemplate,
    };
  }, [parsedCanonical]);

  const renderedSlides: ReactNode[] = useMemo(() => {
    if (!compiledDeck) return [];
    return renderCompiledMdxSlides(compiledDeck, mdxComponents);
  }, [compiledDeck, mdxComponents]);

  const handleCopyAdapter = async () => {
    try {
      await navigator.clipboard.writeText(nextjsAdapterMarkdown);
      setCopiedAdapter(true);
      window.setTimeout(() => setCopiedAdapter(false), 1800);
    } catch {
      setCopiedAdapter(false);
    }
  };

  const handleCopySource = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 1600);
    } catch {
      setCopiedSource(false);
    }
  };

  const errorText =
    compiledDeck && compiledDeck.errors.length > 0
      ? compiledDeck.errors.map((err) => `Slide ${err.slideIndex + 1}: ${err.message}`).join(' · ')
      : null;

  return (
    <div className="flex-1 min-w-0 min-h-0 h-full overflow-hidden">
      <style>{`.sk-compiler-stage .slidekit-deck-container, .sk-compiler-stage [style*="background: black"], .sk-compiler-stage [style*="background-color: rgb(0, 0, 0)"], .sk-compiler-stage .bg-black, .sk-compiler-stage .bg-zinc-950 { background: transparent !important; background-color: transparent !important; }`}</style>
      <StudioCompilerWorkbench
        title="SlideKit Compiler"
        statusText={
          activeTab === 'nextjs'
            ? 'Next.js Adapter'
            : compiling
              ? 'COMPILING...'
              : errorText
                ? `${compiledDeck?.errors.length ?? 0} lỗi cú pháp`
                : `${compiledDeck?.slides.length ?? 0} slides · LIVE`
        }
        statusTone={
          activeTab === 'nextjs'
            ? 'neutral'
            : errorText
              ? 'error'
              : compiling
                ? 'neutral'
                : 'ok'
        }
        modeTabs={[
          { id: 'live', label: 'Biên dịch trực tiếp' },
          { id: 'nextjs', label: 'Thông số & Tích hợp' },
        ]}
        activeModeTab={activeTab}
        onSelectModeTab={(id) => setActiveTab(id as 'live' | 'nextjs')}
        toolbarActions={
          activeTab === 'live' ? (
            <button
              type="button"
              onClick={() => setPrintMode((prev) => !prev)}
              className="ws-lab-btn inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              {printMode ? 'Thoát chế độ in' : 'Xuất PDF (?print=1)'}
            </button>
          ) : null
        }
        onReset={activeTab === 'live' ? () => setSource(CANONICAL_COMPILER_SAMPLE_MDX) : undefined}
        onCopy={activeTab === 'live' ? () => void handleCopySource() : () => void handleCopyAdapter()}
        copied={activeTab === 'live' ? copiedSource : copiedAdapter}
        copyLabel={activeTab === 'live' ? 'Copy MDX' : 'Sao chép'}
        showSplitPane={activeTab === 'live'}
        editorFilename={CANONICAL_COMPILER_FILENAME}
        editorBadge="MDX + KaTeX"
        editorError={errorText}
        editorSlot={
          <>
            <label htmlFor="mdx-compiler-source" className="sr-only">
              Mã nguồn MDX nhiều slide
            </label>
            <textarea
              id="mdx-compiler-source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              spellCheck={false}
            />
          </>
        }
        editorFooter={
          <div className="flex items-center justify-between gap-2">
            <span className="truncate">
              Frontmatter: <strong>{parsedCanonical.frontmatter.title}</strong>
            </span>
            <span className="ws-mono shrink-0">theme: {parsedCanonical.frontmatter.theme}</span>
          </div>
        }
        previewSlot={
          <div className="sk-compiler-stage flex-1 min-h-[380px] flex flex-col justify-center">
            <div className="w-full aspect-video rounded-xl overflow-hidden shadow-md ring-1 ring-slate-300/80 bg-white">
              {renderedSlides.length > 0 ? (
                <SlideDeck
                  slides={renderedSlides}
                  transition={compiledDeck?.frontmatter.transition ?? 'directional-slide'}
                  syncUrl={false}
                  printMode={printMode}
                  onPrintModeChange={setPrintMode}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-[13px] font-mono">
                  {compiling ? 'Đang biên dịch MDX...' : 'Không có slide hợp lệ để hiển thị.'}
                </div>
              )}
            </div>
          </div>
        }
        previewFooter={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>@mdx-js/mdx + remark-gfm + remark-math + rehype-katex</span>
            <span className="ws-mono">Phím O: Overview · ← →: Chuyển slide</span>
          </div>
        }
        alternateSlot={
          <div className="max-w-4xl mx-auto rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-200 bg-slate-50">
              <h2 className="text-[14px] font-semibold text-slate-900">
                Thông số &amp; Tích hợp Next.js App Router &amp; Xuất bản PDF
              </h2>
              <p className="text-[11.5px] text-slate-500 font-mono mt-0.5">
                docs/nextjs-adapter/README.md · lib/slides.ts · app/decks/[slug]/page.tsx
              </p>
            </div>
            <pre className="p-5 font-mono text-[12px] leading-[1.68] text-slate-800 whitespace-pre-wrap break-words">
              {nextjsAdapterMarkdown}
            </pre>
          </div>
        }
      />
    </div>
  );
}
