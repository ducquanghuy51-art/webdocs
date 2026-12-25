'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Printer,
  X,
} from 'lucide-react';
import { SlideStage } from '../view/SlideStage';
import {
  StepProvider,
  buildPrintUrl,
  buildSlideUrl,
  computeDeckNavigation,
  computeOverviewJump,
  parsePrintParam,
  parseSlideParam,
} from '../../../core/state/StepContext';
import { SlideTransitionStageRenderer } from '../../navigation/transitions';
import { STAGE_HEIGHT, STAGE_WIDTH, type SlideDeckProps } from '../../../core/types';

const OVERVIEW_SCALE = 0.24;
const THUMB_WIDTH = Math.round(STAGE_WIDTH * OVERVIEW_SCALE);
const THUMB_HEIGHT = Math.round(STAGE_HEIGHT * OVERVIEW_SCALE);
const NOOP_STEPS = () => undefined;

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function SlideDeck({
  slides,
  transition = 'directional-slide',
  transitionConfig,
  initialSlide = 0,
  syncUrl = true,
  urlParam = 's',
  showControls = true,
  showProgress = true,
  showOverviewButton = true,
  showPrintButton = true,
  printMode = false,
  className = '',
  onSlideChange,
  onPrintModeChange,
}: SlideDeckProps) {
  const totalSlides = Math.max(1, slides.length);
  const prefersReducedMotion = useReducedMotion();

  const [navState, setNavState] = useState<{
    slideIndex: number;
    stepIndex: number;
    direction: 1 | -1;
  }>(() => {
    const startIndex =
      typeof window !== 'undefined' && syncUrl
        ? parseSlideParam(window.location.search, urlParam, totalSlides, initialSlide)
        : Math.min(Math.max(0, initialSlide), totalSlides - 1);
    return {
      slideIndex: startIndex,
      stepIndex: 0,
      direction: 1,
    };
  });

  const [internalPrintMode, setInternalPrintMode] = useState<boolean>(() => {
    if (printMode) return true;
    if (typeof window !== 'undefined' && syncUrl) {
      return parsePrintParam(window.location.search);
    }
    return false;
  });

  const effectivePrintMode = printMode || internalPrintMode;

  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [slideTotalSteps, setSlideTotalSteps] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState<boolean>(false);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const onSlideChangeRef = useRef(onSlideChange);
  onSlideChangeRef.current = onSlideChange;
  const activeSlideIndexRef = useRef<number>(navState.slideIndex);
  activeSlideIndexRef.current = navState.slideIndex;
  const stepsBySlideRef = useRef<Record<number, number>>({});

  // Sync step count safely across concurrent exiting/entering slides
  useEffect(() => {
    setSlideTotalSteps(stepsBySlideRef.current[navState.slideIndex] ?? 0);
  }, [navState.slideIndex]);

  const currentSlideStepsHandler = useMemo(() => {
    const targetSlide = navState.slideIndex;
    return (total: number) => {
      stepsBySlideRef.current[targetSlide] = total;
      if (activeSlideIndexRef.current === targetSlide) {
        setSlideTotalSteps(total);
      }
    };
  }, [navState.slideIndex]);

  useEffect(() => {
    setInternalPrintMode(printMode);
  }, [printMode]);

  // Clamp slide index if slides array shrinks
  useEffect(() => {
    setNavState((prev) => {
      if (prev.slideIndex < totalSlides) return prev;
      return { slideIndex: totalSlides - 1, stepIndex: 0, direction: -1 };
    });
  }, [totalSlides]);

  // Sync URL ?s=N via replaceState without reload
  useEffect(() => {
    onSlideChangeRef.current?.(navState.slideIndex);
    if (!syncUrl || effectivePrintMode || typeof window === 'undefined') return;
    const nextUrl = buildSlideUrl(
      window.location.pathname,
      window.location.search,
      window.location.hash,
      urlParam,
      navState.slideIndex,
    );
    window.history.replaceState(window.history.state, '', nextUrl);
  }, [navState.slideIndex, syncUrl, urlParam, effectivePrintMode]);

  // Keep fullscreen state synced with native fullscreenchange
  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = document.fullscreenElement === deckRef.current;
      setIsFullscreen(active);
      if (active) setIsFallbackFullscreen(false);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    revealControls();
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [revealControls]);

  const navigate = useCallback(
    (action: 'next' | 'prev' | 'first' | 'last') => {
      revealControls();
      setNavState((prev) =>
        computeDeckNavigation(prev.slideIndex, totalSlides, prev.stepIndex, slideTotalSteps, action),
      );
    },
    [revealControls, slideTotalSteps, totalSlides],
  );

  const jumpToSlide = useCallback(
    (targetIndex: number) => {
      revealControls();
      setNavState((prev) => computeOverviewJump(prev.slideIndex, targetIndex, totalSlides));
      setOverviewOpen(false);
    },
    [revealControls, totalSlides],
  );

  const setPrintModeState = useCallback(
    (enabled: boolean) => {
      setInternalPrintMode(enabled);
      setOverviewOpen(false);
      if (syncUrl && typeof window !== 'undefined') {
        const nextUrl = buildPrintUrl(
          window.location.pathname,
          window.location.search,
          window.location.hash,
          enabled,
        );
        window.history.replaceState(window.history.state, '', nextUrl);
      }
      onPrintModeChange?.(enabled);
    },
    [onPrintModeChange, syncUrl],
  );

  const toggleFullscreen = useCallback(async () => {
    revealControls();
    const el = deckRef.current;
    if (!el) return;

    if (document.fullscreenElement === el) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsFallbackFullscreen(false);
      }
      return;
    }

    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false);
      return;
    }

    if (typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // Iframe sandbox may deny native Fullscreen API; use fixed overlay fallback
      }
    }
    setIsFallbackFullscreen(true);
  }, [isFallbackFullscreen, revealControls]);

  // Keyboard navigation (← → Space Home End F O Escape)
  useEffect(() => {
    if (effectivePrintMode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      if (event.key === 'o' || event.key === 'O') {
        event.preventDefault();
        revealControls();
        setOverviewOpen((prev) => !prev);
        return;
      }

      if (event.key === 'Escape') {
        if (overviewOpen) {
          event.preventDefault();
          setOverviewOpen(false);
          return;
        }
        if (isFallbackFullscreen) {
          event.preventDefault();
          setIsFallbackFullscreen(false);
        }
        return;
      }

      if (overviewOpen) return;

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ': {
          event.preventDefault();
          navigate('next');
          break;
        }
        case 'ArrowLeft':
        case 'PageUp': {
          event.preventDefault();
          navigate('prev');
          break;
        }
        case 'Home': {
          event.preventDefault();
          navigate('first');
          break;
        }
        case 'End': {
          event.preventDefault();
          navigate('last');
          break;
        }
        case 'f':
        case 'F': {
          event.preventDefault();
          void toggleFullscreen();
          break;
        }
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [effectivePrintMode, isFallbackFullscreen, navigate, overviewOpen, revealControls, toggleFullscreen]);

  // Dedicated Print / PDF Export Mode (`?print=1` or `printMode={true}`)
  if (effectivePrintMode) {
    return (
      <div
        data-testid="slide-deck-print"
        className={`slide-kit-print-root w-full h-full overflow-y-auto bg-zinc-200/80 ${className}`}
      >
        <div className="slide-kit-no-print sticky top-0 z-30 h-13 px-5 bg-zinc-950/95 text-white border-b border-white/10 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[13px]">
            <span className="font-semibold">Chế độ Xuất PDF (?print=1)</span>
            <span className="text-zinc-500" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[12px] text-sky-300 tabular-nums">
              {totalSlides} trang · {STAGE_WIDTH}×{STAGE_HEIGHT} · Step mở toàn bộ
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-lg bg-white text-zinc-950 text-[12px] font-semibold hover:bg-zinc-200 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              In / Lưu PDF
            </button>
            <button
              type="button"
              onClick={() => setPrintModeState(false)}
              className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg border border-white/20 text-zinc-200 text-[12px] font-medium hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Thoát chế độ in
            </button>
          </div>
        </div>

        <MotionConfig transition={{ duration: 0, delay: 0 }} reducedMotion="always">
          <div className="slide-kit-print-stack py-8 px-6 flex flex-col items-center gap-8">
            {slides.map((slideNode, index) => (
              <div
                key={`print-slide-${index}`}
                data-print-slide={index + 1}
                style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT }}
                className="slide-kit-print-page relative shrink-0 overflow-hidden bg-white shadow-[0_20px_50px_-18px_rgba(9,9,11,0.3)] ring-1 ring-zinc-950/15"
              >
                <StepProvider
                  currentStep={Number.POSITIVE_INFINITY}
                  totalSteps={0}
                  onTotalStepsChange={NOOP_STEPS}
                  printMode={true}
                >
                  {slideNode}
                </StepProvider>
              </div>
            ))}
          </div>
        </MotionConfig>
      </div>
    );
  }

  const progressFraction = (navState.slideIndex + 1) / totalSlides;
  const activeFullscreen = isFullscreen || isFallbackFullscreen;
  const canGoPrev = navState.slideIndex > 0 || navState.stepIndex > 0;
  const canGoNext = navState.slideIndex < totalSlides - 1 || navState.stepIndex < slideTotalSteps;

  const formattedCurrent = String(navState.slideIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <div
      ref={deckRef}
      data-testid="slide-deck"
      data-slide-index={navState.slideIndex + 1}
      data-step-index={navState.stepIndex}
      onMouseMove={revealControls}
      onMouseEnter={revealControls}
      className={
        isFallbackFullscreen
          ? 'fixed inset-0 z-50 bg-zinc-950 flex items-center justify-center'
          : `relative w-full h-full bg-zinc-950 overflow-hidden select-none ${className}`
      }
    >
      <SlideStage className="w-full h-full">
        <SlideTransitionStageRenderer
          slideKey={navState.slideIndex}
          navDirection={navState.direction}
          transition={transition}
          transitionConfig={transitionConfig}
          printMode={false}
        >
          <StepProvider
            currentStep={navState.stepIndex}
            totalSteps={slideTotalSteps}
            onTotalStepsChange={currentSlideStepsHandler}
            printMode={false}
          >
            {slides[navState.slideIndex] ?? null}
          </StepProvider>
        </SlideTransitionStageRenderer>
      </SlideStage>

      {/* Slide Overview Grid Overlay (O key · scale 0.24) */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Tổng quan toàn bộ slide"
            data-testid="slide-overview"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="absolute inset-0 z-30 bg-zinc-950/92 backdrop-blur-md flex flex-col overflow-hidden"
          >
            <div className="h-14 px-6 border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <LayoutGrid className="w-4 h-4 text-sky-400" />
                <span className="text-[14px] font-semibold text-white">
                  Slide Overview
                </span>
                <span className="font-mono text-[12px] text-zinc-400 tabular-nums">
                  {totalSlides} trang · tỷ lệ 24% (scale 0.24)
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-[12px] text-zinc-400">
                  Nhấn vào trang để chuyển nhanh · <kbd className="font-mono text-zinc-200">O</kbd> /{' '}
                  <kbd className="font-mono text-zinc-200">Esc</kbd> để đóng
                </span>
                <button
                  type="button"
                  onClick={() => setOverviewOpen(false)}
                  aria-label="Đóng Slide Overview"
                  className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex flex-wrap justify-center gap-6">
                {slides.map((slideNode, index) => {
                  const isCurrent = index === navState.slideIndex;
                  return (
                    <div
                      key={`overview-thumb-${index}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => jumpToSlide(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          jumpToSlide(index);
                        }
                      }}
                      aria-label={`Chuyển tới slide ${index + 1}`}
                      data-overview-slide={index + 1}
                      className={`group cursor-pointer flex flex-col items-start gap-2 text-left rounded-xl p-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isCurrent
                          ? 'bg-sky-500/15 ring-2 ring-sky-400'
                          : 'bg-white/[0.03] ring-1 ring-white/10 hover:ring-white/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div
                        style={{ width: THUMB_WIDTH, height: THUMB_HEIGHT }}
                        className="relative overflow-hidden rounded-lg bg-zinc-900 shadow-lg"
                      >
                        <div
                          style={{
                            width: STAGE_WIDTH,
                            height: STAGE_HEIGHT,
                            transform: `scale(${OVERVIEW_SCALE})`,
                            transformOrigin: 'top left',
                          }}
                          className="pointer-events-none select-none"
                        >
                          <StepProvider
                            currentStep={Number.POSITIVE_INFINITY}
                            totalSteps={0}
                            onTotalStepsChange={NOOP_STEPS}
                            printMode={true}
                          >
                            {slideNode}
                          </StepProvider>
                        </div>
                      </div>
                      <div className="w-full px-1 flex items-center justify-between text-[12px] font-mono tabular-nums">
                        <span className={isCurrent ? 'text-sky-300 font-semibold' : 'text-zinc-300'}>
                          Slide {String(index + 1).padStart(2, '0')}
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] text-sky-400">Đang chiếu</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showControls && !overviewOpen && (
        <div
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-200 focus-within:opacity-100 hover:opacity-100 ${
            controlsVisible ? 'opacity-100' : 'opacity-20'
          }`}
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-zinc-950/85 text-zinc-100 border border-white/15 backdrop-blur-md shadow-lg">
            <button
              type="button"
              onClick={() => navigate('prev')}
              disabled={!canGoPrev}
              aria-label="Slide trước"
              className="p-1.5 rounded-full text-zinc-200 hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="px-2.5 text-xs font-mono tabular-nums text-zinc-200 whitespace-nowrap">
              <span>{formattedCurrent}</span>
              <span className="text-zinc-500 mx-1">/</span>
              <span className="text-zinc-400">{formattedTotal}</span>
              {slideTotalSteps > 0 && (
                <span className="ml-2 text-sky-300">
                  · bước {navState.stepIndex}/{slideTotalSteps}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('next')}
              disabled={!canGoNext}
              aria-label="Slide tiếp theo"
              className="p-1.5 rounded-full text-zinc-200 hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-white/15 mx-1" aria-hidden="true" />

            {showOverviewButton && (
              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                aria-label="Tổng quan slide (O)"
                title="Slide Overview (O)"
                className="p-1.5 rounded-full text-zinc-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            )}

            {showPrintButton && (
              <button
                type="button"
                onClick={() => setPrintModeState(true)}
                aria-label="Chế độ xuất PDF (?print=1)"
                title="Xuất PDF (?print=1)"
                className="p-1.5 rounded-full text-zinc-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Printer className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={activeFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình (F)'}
              title="Toàn màn hình (F)"
              className="p-1.5 rounded-full text-zinc-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {activeFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      )}

      {showProgress && !overviewOpen && (
        <div
          className="absolute bottom-0 inset-x-0 h-[3px] bg-white/10 z-20 pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            className="h-full bg-sky-400 origin-left"
            initial={false}
            animate={{ scaleX: progressFraction }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      )}
    </div>
  );
}
