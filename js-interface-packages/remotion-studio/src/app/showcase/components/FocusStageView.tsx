import {
  ACADEMIC_PAPER_THEME,
  CHALKBOARD_THEME,
  DARK_THEME,
  LIGHT_THEME,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import {Player, PlayerRef} from '@remotion/player';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Film,
  Heart,
  Layers,
  MessageCircle,
  RotateCcw,
  Share2,
  Smartphone,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {getItemPlatformBadges, hasCustomBackendHelpers} from '../catalogFilters';
import type {ShowcaseItem} from '../registry';
import {useDemoComponent} from '../useDemoComponent';
import {ErrorBoundary, ErrorNotice, LoadingNotice} from '../../studio/LoadBoundary';

export type ShowcaseThemeId = CanonicalShellThemeId;
export type ShowcaseAspectId = '16:9' | '9:16' | '4:5' | '1:1';
type InspectorTabId = 'props' | 'usage' | 'backend';

const ASPECT_PRESETS: Record<
  ShowcaseAspectId,
  {label: string; width: number; height: number; frameClass: string}
> = {
  '16:9': {
    label: '16:9',
    width: 1920,
    height: 1080,
    frameClass: 'w-full aspect-video',
  },
  '9:16': {
    label: '9:16',
    width: 1080,
    height: 1920,
    frameClass: 'w-full max-w-[360px] mx-auto aspect-[9/16]',
  },
  '4:5': {
    label: '4:5',
    width: 1080,
    height: 1350,
    frameClass: 'w-full max-w-[432px] mx-auto aspect-[4/5]',
  },
  '1:1': {
    label: '1:1',
    width: 1080,
    height: 1080,
    frameClass: 'w-full max-w-[540px] mx-auto aspect-square',
  },
};

const THEME_PRESETS: Record<
  ShowcaseThemeId,
  {label: string; theme: typeof DARK_THEME; containerClass: string}
> = {
  editorial: {
    label: 'Editorial',
    theme: ACADEMIC_PAPER_THEME,
    containerClass: 'bg-[#f7f2e6]',
  },
  modern: {
    label: 'Modern',
    theme: DARK_THEME,
    containerClass: 'bg-[#09090b]',
  },
  blueprint: {
    label: 'Blueprint',
    theme: DARK_THEME,
    containerClass: 'bg-[#0a1628]',
  },
  chalkboard: {
    label: 'Chalkboard',
    theme: CHALKBOARD_THEME,
    containerClass: 'bg-[#14261c]',
  },
};

export interface FocusStageViewProps {
  item: ShowcaseItem;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onBackToGallery: () => void;
  previewTheme: ShowcaseThemeId;
  previewAspect: ShowcaseAspectId;
  onPreviewAspectChange: (aspect: ShowcaseAspectId) => void;
  showHudOverlay: boolean;
  onToggleHudOverlay: () => void;
  renderMode: 'player' | 'static';
  onToggleRenderMode: () => void;
  staticFrame: number;
  onStaticFrameChange: (frame: number) => void;
  isCopied: boolean;
  onCopyUsage: () => void;
  onOpenCodeDialog: () => void;
  embedded?: boolean;
}

export function FocusStageView({
  item,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onBackToGallery,
  previewTheme,
  previewAspect,
  onPreviewAspectChange,
  showHudOverlay,
  onToggleHudOverlay,
  renderMode,
  onToggleRenderMode,
  staticFrame,
  onStaticFrameChange,
  isCopied,
  onCopyUsage,
  onOpenCodeDialog,
  embedded = false,
}: FocusStageViewProps) {
  const playerRef = useRef<PlayerRef>(null);
  const staticContainerRef = useRef<HTMLDivElement>(null);
  const [staticContainerWidth, setStaticContainerWidth] = useState<number>(960);
  const [inspectorTab, setInspectorTab] = useState<InspectorTabId>('props');
  const demo = useDemoComponent(item);

  const supportsStaticMode = item.libraryId !== 'examples';
  const effectiveRenderMode = supportsStaticMode ? renderMode : 'player';
  const nativeAspect: ShowcaseAspectId =
    item.width === 1080 && item.height === 1920
      ? '9:16'
      : item.width === 1080 && item.height === 1350
        ? '4:5'
        : item.width === item.height
          ? '1:1'
          : '16:9';
  const effectiveAspect: ShowcaseAspectId = item.supportsMultiAspect
    ? previewAspect
    : nativeAspect;
  const previewWidth = item.supportsMultiAspect
    ? ASPECT_PRESETS[effectiveAspect].width
    : item.width;
  const previewHeight = item.supportsMultiAspect
    ? ASPECT_PRESETS[effectiveAspect].height
    : item.height;
  const previewFrameClass = ASPECT_PRESETS[effectiveAspect].frameClass;
  const canShowHud = effectiveAspect === '9:16';

  useEffect(() => {
    const el = staticContainerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateSize = () => setStaticContainerWidth(el.clientWidth || 960);
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [effectiveRenderMode, item.id, effectiveAspect]);

  useEffect(() => {
    if (item.libraryId !== 'examples' && inspectorTab === 'backend') {
      setInspectorTab('props');
    }
  }, [item.id, item.libraryId, inspectorTab]);

  const handleReplay = () => {
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
  };

  const handleSeekToScene = (frame: number) => {
    playerRef.current?.seekTo(frame);
    playerRef.current?.play();
  };

  const badges = getItemPlatformBadges(item);
  const hasHelpers = hasCustomBackendHelpers(item);

  return (
    <div className={embedded ? 'flex flex-col' : 'min-h-screen bg-slate-50 text-slate-900 flex flex-col'}>
      {/* Focus Top Bar */}
      {!embedded && (
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 h-15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToGallery}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Quay lại Gallery</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 min-w-0 truncate">
              <span>{item.libraryId === 'examples' ? 'Examples' : 'Components'}</span>
              <span aria-hidden="true">/</span>
              <span className="truncate">{item.subgroupLabel}</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900 truncate">
                {item.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                aria-label="Mục trước"
                className="p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none border-r border-slate-200"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                aria-label="Mục tiếp theo"
                className="p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none"
              >
                <ChevronRight size={15} />
              </button>
            </div>

            <button
              type="button"
              onClick={onCopyUsage}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
            >
              {isCopied ? <Check size={14} /> : <Copy size={14} />}
              <span>{isCopied ? 'Copied' : 'Copy Usage'}</span>
            </button>
          </div>
        </div>
      </header>
      )}

      {/* Stage Main */}
      <main className={embedded ? 'w-full max-w-4xl mx-auto space-y-3' : 'flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8'}>
        {/* Title & Metadata */}
        {!embedded && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
              {item.subgroupLabel}
            </span>
            {badges.map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-mono text-[11px] font-semibold"
              >
                {badge}
              </span>
            ))}
            {item.libraryId === 'examples' && (
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                  hasHelpers
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {hasHelpers ? 'Có helper ngoài' : '100% fast*'}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {item.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {item.summary}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
            <span>{item.filePath}</span>
            <span aria-hidden="true">·</span>
            <span>
              {previewWidth}×{previewHeight}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.fps} fps</span>
            <span aria-hidden="true">·</span>
            <span>{item.durationInFrames} frames</span>
          </div>
          {item.compatibleCommands.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-slate-500 mr-1">
                Lệnh đầu vào:
              </span>
              {item.compatibleCommands.map((cmd) => (
                <code
                  key={cmd}
                  className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-mono font-semibold"
                >
                  {cmd}()
                </code>
              ))}
            </div>
          )}
        </section>
        )}

        {/* Preview Section */}
        <section className="space-y-2.5">
          {!embedded && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-900">
              {effectiveRenderMode === 'player'
                ? 'Live Preview (@remotion/player)'
                : 'Static React Preview (No Remotion Player)'}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {item.supportsMultiAspect && (
                <div
                  role="group"
                  aria-label="Preview Aspect Ratio"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden"
                >
                  {(['16:9', '9:16', '4:5', '1:1'] as const).map((ratioId) => {
                    const active = effectiveAspect === ratioId;
                    return (
                      <button
                        key={ratioId}
                        type="button"
                        onClick={() => onPreviewAspectChange(ratioId)}
                        className={`px-2.5 py-1.5 text-xs font-mono font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {ratioId}
                      </button>
                    );
                  })}
                </div>
              )}

              {canShowHud && (
                <button
                  type="button"
                  aria-pressed={showHudOverlay}
                  onClick={onToggleHudOverlay}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    showHudOverlay
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Smartphone size={13} />
                  <span>HUD Overlay</span>
                </button>
              )}

              {supportsStaticMode && (
                <button
                  type="button"
                  onClick={onToggleRenderMode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {effectiveRenderMode === 'player' ? (
                    <Layers size={13} />
                  ) : (
                    <Film size={13} />
                  )}
                  <span>
                    {effectiveRenderMode === 'player'
                      ? 'Static React'
                      : 'Remotion Player'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenCodeDialog}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 size={14} />
                <span>Code &amp; Props</span>
              </button>

              {effectiveRenderMode === 'player' && (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw size={13} />
                  <span>Replay</span>
                </button>
              )}
            </div>
          </div>
          )}

          {effectiveRenderMode === 'static' && (
            <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-600">
              <label
                htmlFor="static-frame-slider"
                className="font-medium whitespace-nowrap"
              >
                Pinned Frame:
              </label>
              <input
                id="static-frame-slider"
                type="range"
                min={0}
                max={Math.max(1, item.durationInFrames - 1)}
                value={Math.min(staticFrame, item.durationInFrames - 1)}
                onChange={(e) => onStaticFrameChange(Number(e.target.value))}
                className="flex-1 min-w-32 accent-indigo-600"
              />
              <span className="font-mono tabular-nums text-slate-900 w-12 text-right">
                {Math.min(staticFrame, item.durationInFrames - 1)}
              </span>
              <button
                type="button"
                onClick={() => onStaticFrameChange(120)}
                className="px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium whitespace-nowrap"
              >
                Settled (120)
              </button>
            </div>
          )}

          <div
            ref={staticContainerRef}
            className={`relative ${previewFrameClass} rounded-2xl overflow-hidden border border-slate-200 shadow-sm ${
              THEME_PRESETS[previewTheme].containerClass
            }`}
          >
            <ErrorBoundary
              resetKey={`${item.id}-${effectiveRenderMode}`}
              text="Không dựng được bản xem trước của mục này."
            >
              <VideoThemeProvider theme={THEME_PRESETS[previewTheme].theme}>
                {demo.status === 'loading' ? (
                  <LoadingNotice text="Đang tải bản xem trước…" />
                ) : demo.status === 'error' ? (
                  <ErrorNotice text="Không tải được bản xem trước. Hãy tải lại trang rồi thử lại." />
                ) : effectiveRenderMode === 'player' ? (
                  <Player
                    key={`${item.id}-${effectiveAspect}`}
                    ref={playerRef}
                    component={demo.Component}
                    durationInFrames={item.durationInFrames}
                    compositionWidth={previewWidth}
                    compositionHeight={previewHeight}
                    fps={item.fps}
                    controls
                    loop
                    autoPlay
                    style={{width: '100%', height: '100%'}}
                  />
                ) : (
                  <StaticFrameProvider
                    frame={Math.min(staticFrame, item.durationInFrames - 1)}
                    width={previewWidth}
                    height={previewHeight}
                    fps={item.fps}
                    durationInFrames={item.durationInFrames}
                  >
                    <div
                      style={{
                        width: previewWidth,
                        height: previewHeight,
                        transform: `scale(${staticContainerWidth / previewWidth})`,
                        transformOrigin: 'top left',
                      }}
                    >
                      <demo.Component />
                    </div>
                  </StaticFrameProvider>
                )}
              </VideoThemeProvider>
            </ErrorBoundary>

            {canShowHud && showHudOverlay && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between text-white select-none"
              >
                <div className="h-[12%] bg-rose-950/55 border-b border-dashed border-rose-300/70 px-3 pt-2 flex items-center justify-between text-[10px] font-medium">
                  <span className="opacity-80">Following · For You</span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-600/80 font-mono text-[9px]">
                    Top 12%
                  </span>
                </div>

                <div className="relative flex-1">
                  <div className="absolute inset-y-2 left-2 right-[15%] border border-dashed border-emerald-300/60 rounded-lg" />
                  <div className="absolute right-0 top-0 bottom-0 w-[15%] bg-rose-950/55 border-l border-dashed border-rose-300/70 flex flex-col items-center justify-end pb-3 gap-3">
                    <span className="px-1 py-0.5 rounded bg-rose-600/80 font-mono text-[8px]">
                      15%
                    </span>
                    <div className="flex flex-col items-center gap-0.5">
                      <Heart size={16} className="fill-white/80 text-white" />
                      <span className="text-[9px] font-mono">12.4k</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <MessageCircle
                        size={16}
                        className="fill-white/70 text-white"
                      />
                      <span className="text-[9px] font-mono">348</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Share2 size={16} className="text-white" />
                      <span className="text-[9px] font-mono">Share</span>
                    </div>
                  </div>
                </div>

                <div className="h-[28%] bg-gradient-to-t from-rose-950/85 via-rose-950/60 to-rose-950/35 border-t border-dashed border-rose-300/70 px-3 py-2 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="px-1.5 py-0.5 rounded bg-rose-600/80 font-mono text-[9px]">
                      Bottom 28%
                    </span>
                  </div>
                  <div className="space-y-1 pr-10">
                    <div className="text-[11px] font-semibold">
                      @remotion.math
                    </div>
                    <div className="text-[10px] text-white/85 line-clamp-2">
                      {item.name} — Safe area check (TikTok / Shorts / Reels)
                    </div>
                    <div className="text-[9px] font-mono text-white/70">
                      ♫ Original Sound · {previewWidth}×{previewHeight}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {embedded && (
            <div className="flex items-center justify-between gap-2 pt-1 text-xs text-slate-500">
              <span className="font-mono tabular-nums">
                {previewWidth}×{previewHeight} · {item.fps} fps · {item.durationInFrames}f
              </span>
              <div className="flex items-center gap-1.5">
                {supportsStaticMode && (
                  <button
                    type="button"
                    onClick={onToggleRenderMode}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md whitespace-nowrap"
                  >
                    {effectiveRenderMode === 'player' ? <Layers size={12} /> : <Film size={12} />}
                    <span>{effectiveRenderMode === 'player' ? 'Static React' : 'Player'}</span>
                  </button>
                )}
                {effectiveRenderMode === 'player' && (
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md whitespace-nowrap"
                  >
                    <RotateCcw size={12} />
                    <span>Replay</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {effectiveRenderMode === 'player' &&
            item.scenes &&
            item.scenes.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-slate-500 mr-1">
                  Slides:
                </span>
                {item.scenes.map((scene) => (
                  <button
                    key={`${item.id}-scene-${scene.frame}`}
                    type="button"
                    onClick={() => handleSeekToScene(scene.frame)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    {scene.label}
                  </button>
                ))}
              </div>
            )}
        </section>

        {/* Tabbed Inspector */}
        {!embedded && (
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div
            role="tablist"
            aria-label="Component Inspector"
            className="flex items-center gap-6 px-5 border-b border-slate-200 bg-slate-50/60"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inspectorTab === 'props'}
              onClick={() => setInspectorTab('props')}
              className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                inspectorTab === 'props'
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Props &amp; Đầu vào ({item.props.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inspectorTab === 'usage'}
              onClick={() => setInspectorTab('usage')}
              className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                inspectorTab === 'usage'
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Cú pháp sử dụng
            </button>
            {item.libraryId === 'examples' && (
              <button
                type="button"
                role="tab"
                aria-selected={inspectorTab === 'backend'}
                onClick={() => setInspectorTab('backend')}
                className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                  inspectorTab === 'backend'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Hàm backend (fast* / helper)
              </button>
            )}
          </div>

          <div className="p-5">
            {inspectorTab === 'props' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-2.5 pr-4 whitespace-nowrap">Prop</th>
                      <th className="py-2.5 px-4 whitespace-nowrap">Type</th>
                      <th className="py-2.5 px-4 whitespace-nowrap">Default</th>
                      <th className="py-2.5 pl-4">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {item.props.map((prop) => (
                      <tr key={prop.name} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                          {prop.name}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs text-indigo-700 whitespace-nowrap">
                          {prop.type}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {prop.defaultValue}
                        </td>
                        <td className="py-2.5 pl-4 text-slate-600 text-xs sm:text-sm">
                          {prop.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {inspectorTab === 'usage' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Đoạn mã minh họa (có thể copy trực tiếp)
                  </span>
                  <button
                    type="button"
                    onClick={onCopyUsage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs sm:text-sm leading-relaxed overflow-x-auto">
                  <code>{item.usageCode}</code>
                </pre>
              </div>
            )}

            {inspectorTab === 'backend' && item.libraryId === 'examples' && (
              <div>
                {item.customBackendHelpers &&
                item.customBackendHelpers.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                          <th className="py-2.5 pr-4 whitespace-nowrap">Hàm</th>
                          <th className="py-2.5 px-4">Vai trò</th>
                          <th className="py-2.5 pl-4">
                            Lý do không dùng từ fast*
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {item.customBackendHelpers.map((helper) => (
                          <tr key={helper.name}>
                            <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-amber-700 whitespace-nowrap">
                              {helper.name}
                            </td>
                            <td className="py-2.5 px-4 text-slate-700 text-xs sm:text-sm">
                              {helper.purpose}
                            </td>
                            <td className="py-2.5 pl-4 text-slate-600 text-xs sm:text-sm">
                              {helper.reasonNotInFast}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                    Không có (sử dụng 100% API từ thư viện{' '}
                    <code className="font-mono font-semibold">fast*</code> hoặc
                    component trình diễn thuần UI).
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
        )}
      </main>
    </div>
  );
}
