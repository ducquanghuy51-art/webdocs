import {StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import type {CanonicalShellThemeId} from '@webdocs/studio-shell';
import React, {Component, useEffect, useRef, useState} from 'react';
import {
  getItemAspectLabel,
  getItemPlatformBadges,
  hasCustomBackendHelpers,
} from '../catalogFilters';
import {
  COMPATIBILITY_TIER_LABELS,
  FAST_PACKAGE_LABELS,
  ROLE_LABELS,
} from '../classification';
import type {ShowcaseItem} from '../registry';
import {useDemoComponent} from '../useDemoComponent';

interface ThumbnailBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ThumbnailBoundaryState {
  hasError: boolean;
}

class ThumbnailErrorBoundary extends Component<
  ThumbnailBoundaryProps,
  ThumbnailBoundaryState
> {
  state: ThumbnailBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ThumbnailBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LazyThumbnail({item, themeId}: {item: ShowcaseItem; themeId: CanonicalShellThemeId}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const demo = useDemoComponent(item, isVisible);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {rootMargin: '240px'},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const aspect = getItemAspectLabel(item);
  const isVertical = aspect === '9:16';
  const targetWidth = isVertical ? 1080 : item.width || 1920;
  const targetHeight = isVertical ? 1920 : item.height || 1080;
  const previewFrame = Math.min(120, Math.max(0, item.durationInFrames - 1));

  // Scale factors sized cleanly for a 380x196 card thumbnail slot
  const scale = isVertical ? 168 / targetHeight : 340 / targetWidth;

  const fallback = (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-slate-900 text-slate-300">
      <div className="text-xs font-mono text-sky-400">{item.packageName}</div>
      <div className="mt-1 text-sm font-semibold text-white line-clamp-1">
        {item.name}
      </div>
    </div>
  );

  return (
    <div
      ref={hostRef}
      className="w-full h-full flex items-center justify-center overflow-hidden bg-slate-950 select-none pointer-events-none"
    >
      {demo.status === 'loading' ? (
        <div
          aria-busy={isVisible}
          title="Đang tải ảnh xem trước"
          className="w-24 h-2 rounded-full bg-slate-800 animate-pulse"
        />
      ) : demo.status === 'error' ? (
        fallback
      ) : (
        <ThumbnailErrorBoundary fallback={fallback}>
          <VideoThemeProvider theme={themeId}>
            <StaticFrameProvider
              frame={previewFrame}
              width={targetWidth}
              height={targetHeight}
              fps={item.fps}
              durationInFrames={item.durationInFrames}
            >
              {isVertical ? (
                <div
                  className="rounded-xl border-2 border-slate-700 overflow-hidden shadow-lg bg-slate-950"
                  style={{
                    width: Math.round(targetWidth * scale),
                    height: Math.round(targetHeight * scale),
                  }}
                >
                  <div
                    style={{
                      width: targetWidth,
                      height: targetHeight,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <demo.Component />
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    width: Math.round(targetWidth * scale),
                    height: Math.round(targetHeight * scale),
                  }}
                >
                  <div
                    style={{
                      width: targetWidth,
                      height: targetHeight,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <demo.Component />
                  </div>
                </div>
              )}
            </StaticFrameProvider>
          </VideoThemeProvider>
        </ThumbnailErrorBoundary>
      )}
    </div>
  );
}

export interface ShowcaseCardProps {
  item: ShowcaseItem;
  /** Theme của ảnh xem trước, theo ô chọn theme trên thanh trên. */
  themeId: CanonicalShellThemeId;
  isSelected?: boolean;
  onSelect: (item: ShowcaseItem) => void;
}

export function ShowcaseCard({
  item,
  themeId,
  isSelected = false,
  onSelect,
}: ShowcaseCardProps) {
  const badges = getItemPlatformBadges(item);
  const hasHelpers = hasCustomBackendHelpers(item);
  const durationSeconds = Math.max(
    1,
    Math.round(item.durationInFrames / Math.max(1, item.fps)),
  );

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group text-left bg-white rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-indigo-600 ${
        isSelected
          ? 'border-indigo-600 shadow-sm ring-1 ring-indigo-600/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Visual Thumbnail */}
      <div className="relative h-48 w-full bg-slate-950 border-b border-slate-200 overflow-hidden">
        <LazyThumbnail item={item} themeId={themeId} />
        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-[10px] font-mono font-semibold text-slate-100 tabular-nums">
          {durationSeconds}s · {item.fps}fps
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors">
            {item.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            <span className="font-normal text-slate-700">
              {item.subgroupLabel}
            </span>{' '}
            · {item.summary}
          </p>
          {item.selectionHint && (
            <p className="mt-1.5 text-[11px] text-amber-700 bg-amber-50/70 border border-amber-200/70 rounded-md px-2 py-1 line-clamp-2">
              {item.selectionHint}
            </p>
          )}
        </div>

        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {badges.map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono font-semibold text-slate-700"
              >
                {badge}
              </span>
            ))}
            {item.libraryId === 'examples' ? (
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                  hasHelpers
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {hasHelpers ? 'Có helper' : '100% fast*'}
              </span>
            ) : (
              <>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                    item.audience === 'dev-backend'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-indigo-50 text-indigo-700'
                  }`}
                >
                  {item.audience === 'dev-backend'
                    ? 'Dev / Backend'
                    : ROLE_LABELS[item.role]}
                </span>
                {item.compatibilityTier === 'canonical-cross-studio' && (
                  <span className="px-2 py-0.5 rounded-md bg-sky-50 text-[10px] font-semibold text-sky-700">
                    {COMPATIBILITY_TIER_LABELS[item.compatibilityTier]}
                  </span>
                )}
                {item.compatiblePackages
                  .filter((pkg) => pkg !== 'standalone')
                  .map((pkg) => (
                    <span
                      key={pkg}
                      className="px-2 py-0.5 rounded-md bg-emerald-50 text-[10px] font-mono font-semibold text-emerald-700"
                    >
                      {FAST_PACKAGE_LABELS[pkg]}
                    </span>
                  ))}
                {item.compatibleCommands.slice(0, 2).map((cmd) => (
                  <span
                    key={cmd}
                    className="px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono text-slate-700"
                  >
                    {cmd}()
                  </span>
                ))}
                {item.compatibleCommands.length > 2 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono text-slate-500">
                    +{item.compatibleCommands.length - 2}
                  </span>
                )}
              </>
            )}
          </div>
          <span className="text-[11px] font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Mở Preview →
          </span>
        </div>
      </div>
    </button>
  );
}
