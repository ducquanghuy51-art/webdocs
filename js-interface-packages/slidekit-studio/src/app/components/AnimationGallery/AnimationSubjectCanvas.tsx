import { useMemo } from 'react';
import {
  SlideThemeProvider,
  AnimationSequence,
  SlideCodeBlock,
  DEFAULT_ANIMATION_ACCENT,
  SlideDiagramFrame,
  SlideKineticText,
  SlideMathBlock,
  SlideMotionBlock,
  SlideMotionPathTrack,
  SlideSvgPathDraw,
  computeGridCascadeDelayMs,
  getAnimationPreset,
  type AnimationName,
  type AnimationRuntimeConfig,
  type AnimationTrigger,
  type BuildOrderItemInput,
  type SlideKineticTextMode,
} from '../../../lib';
import {
  ANIMATION_BACKDROP_OPTIONS,
  type AnimationBackdropId,
  type AnimationSubjectId,
  type BuildOrderDemoTrack,
} from './galleryUtils';

export interface AnimationSubjectCanvasProps {
  animation: AnimationName;
  subject: AnimationSubjectId;
  backdrop: AnimationBackdropId;
  config: AnimationRuntimeConfig;
  trigger: AnimationTrigger;
  isActive: boolean;
  stepCycle: number;
  replayKey: number;
  /** When true, renders the 4-track Keynote Build Order choreography slide inside AnimationSequence. */
  timelineMode?: boolean;
  timelineTracks?: BuildOrderDemoTrack[];
  timelineStep?: number;
}

const KINETIC_MODES = new Set<SlideKineticTextMode>([
  'editorial-mask-rise',
  'kinetic-word-blur',
  'typewriter-cursor-cad',
  'cipher-decode-reveal',
]);

const DEMO_CODE = `function divideAndConquer(arr: number[]): number[] {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = divideAndConquer(arr.slice(0, mid));
  const right = divideAndConquer(arr.slice(mid));

  return mergeSorted(left, right);
}`;

const CODE_SPOTLIGHT_RANGES = ['1-2', '4-6', '8'];

interface BackdropTokens {
  rootClass: string;
  cardClass: string;
  subtleCardClass: string;
  headingClass: string;
  bodyClass: string;
  mutedClass: string;
  dividerClass: string;
  codeClass: string;
  codeHeaderClass: string;
  accentHex: string;
  isDark: boolean;
}

function getBackdropTokens(
  backdrop: AnimationBackdropId,
  customAccent?: string,
): BackdropTokens {
  if (backdrop === 'obsidian-kinetic') {
    return {
      rootClass: 'bg-[#07090F] text-white obsidian-dot-grid',
      cardClass: 'bg-[#0F172A]/90 border border-white/14 text-white',
      subtleCardClass: 'bg-white/[0.04] border border-white/10 text-zinc-200',
      headingClass: 'font-sans tracking-[-0.025em] text-white',
      bodyClass: 'text-zinc-300',
      mutedClass: 'text-zinc-400',
      dividerClass: 'border-white/12',
      codeClass: 'rounded-xl bg-[#0B1120] border border-white/12 text-slate-100',
      codeHeaderClass: 'bg-white/[0.03] text-slate-300',
      accentHex: customAccent?.trim() || '#38BDF8',
      isDark: true,
    };
  }

  if (backdrop === 'blueprint-studio') {
    return {
      rootClass: 'blueprint-grid text-slate-900',
      cardClass: 'bg-white/95 border border-slate-300 text-slate-900',
      subtleCardClass: 'bg-white/80 border border-slate-300/80 text-slate-700',
      headingClass: 'font-sans tracking-[-0.025em] text-slate-950',
      bodyClass: 'text-slate-600',
      mutedClass: 'text-slate-500',
      dividerClass: 'border-slate-300/90',
      codeClass: 'rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100',
      codeHeaderClass: 'bg-slate-800/80 text-slate-300',
      accentHex: customAccent?.trim() || '#EA580C',
      isDark: false,
    };
  }

  // academic-editorial
  return {
    rootClass: 'bg-[#FAF8F4] text-[#18181B]',
    cardClass: 'bg-white border border-[#E5DFD3] text-[#18181B]',
    subtleCardClass: 'bg-[#F3EFE6]/75 border border-[#E5DFD3] text-[#3F3F46]',
    headingClass: 'font-serif tracking-[-0.015em] text-[#18181B]',
    bodyClass: 'text-[#52525B]',
    mutedClass: 'text-[#71717A]',
    dividerClass: 'border-[#E5DFD3]',
    codeClass: 'rounded-xl bg-[#18181B] border border-[#27272A] text-zinc-100',
    codeHeaderClass: 'bg-white/[0.04] text-zinc-300',
    accentHex: customAccent?.trim() || '#1E40AF',
    isDark: false,
  };
}

/**
 * Renders the live 1280×720 object animation subject inside SlideStage.
 * Supports all 5 Subject Sandboxes + the 4-track Keynote Build Order choreography slide
 * across all 3 SlideKit visual themes.
 */
export function AnimationSubjectCanvas(props: AnimationSubjectCanvasProps) {
  return (
    <SlideThemeProvider theme={props.backdrop === 'obsidian-kinetic' ? 'modern' : 'editorial'}>
      <AnimationSubject {...props} />
    </SlideThemeProvider>
  );
}

function AnimationSubject({
  animation,
  subject,
  backdrop,
  config,
  trigger,
  isActive,
  stepCycle,
  replayKey,
  timelineMode = false,
  timelineTracks = [],
  timelineStep = 2,
}: AnimationSubjectCanvasProps) {
  const preset = getAnimationPreset(animation);
  const tokens = useMemo(
    () => getBackdropTokens(backdrop, config.accentColor),
    [backdrop, config.accentColor],
  );
  const backdropStyle = {
    backgroundColor: ANIMATION_BACKDROP_OPTIONS.find((option) => option.id === backdrop)?.swatchHex,
  };

  const effectiveConfig = useMemo<AnimationRuntimeConfig>(
    () => ({
      ...config,
      accentColor: config.accentColor ?? tokens.accentHex ?? DEFAULT_ANIMATION_ACCENT,
    }),
    [config, tokens.accentHex],
  );

  const declarativeSequenceItems = useMemo<BuildOrderItemInput[]>(
    () =>
      timelineTracks.map((track) => ({
        id: track.id,
        trigger: track.trigger,
        durationMs: track.durationMs,
        delayMs: track.delayMs,
        order: track.order,
        staggerCount: track.staggerCount,
        staggerMs: track.staggerMs,
      })),
    [timelineTracks],
  );

  // Mode 0: Dedicated 4-track Build Order Choreography Slide inside <AnimationSequence />
  if (timelineMode && timelineTracks.length >= 4) {
    const [trackTitle, trackFormula, trackHighlight, trackNote] = timelineTracks;
    const isTitleKinetic = KINETIC_MODES.has(trackTitle.animation as SlideKineticTextMode);

    return (
      <div
        className={`w-full h-full relative overflow-hidden p-14 flex flex-col justify-between ${tokens.rootClass}`}
        data-stage-mode="build-order-timeline"
        data-backdrop={backdrop}
        style={backdropStyle}
      >
        {/* Top Lecture Chrome */}
        <div
          className={`pb-4 border-b flex items-center justify-between text-[13px] font-mono ${tokens.dividerClass} ${tokens.mutedClass}`}
        >
          <span>CHƯƠNG 03 · BIÊN ĐẠO BUILD ORDER</span>
          <span className="tabular-nums">
            STEP {timelineStep} / 2 · {backdrop.toUpperCase()}
          </span>
        </div>

        {/* Coordinated 4-object <AnimationSequence /> */}
        <AnimationSequence
          baseOrder={1}
          playbackRate={effectiveConfig.playbackRate ?? 1}
          replayKey={replayKey}
          activeStepOverride={timelineStep}
          items={declarativeSequenceItems}
          className="flex-1 flex flex-col justify-center gap-7 py-4"
        >
          {/* Track 1: Headline */}
          <div>
            <p className={`text-[13px] font-mono mb-2 ${tokens.mutedClass}`}>
              01 · {trackTitle.animation} · {trackTitle.trigger}
            </p>
            {isTitleKinetic ? (
              <SlideKineticText
                as="h1"
                sequenceId={trackTitle.id}
                mode={trackTitle.animation as SlideKineticTextMode}
                trigger={trackTitle.trigger}
                order={trackTitle.order}
                text={'Định lý Thợ (Master Theorem)\n& Phân tích Đệ quy'}
                config={{
                  durationMs: trackTitle.durationMs,
                  delayMs: trackTitle.delayMs,
                  staggerMs: trackTitle.staggerMs,
                  accentColor: effectiveConfig.accentColor,
                  playbackRate: effectiveConfig.playbackRate,
                }}
                className={`text-[50px] font-semibold leading-[1.16] ${tokens.headingClass}`}
              />
            ) : (
              <SlideMotionBlock
                sequenceId={trackTitle.id}
                animation={trackTitle.animation}
                trigger={trackTitle.trigger}
                order={trackTitle.order}
                config={{
                  durationMs: trackTitle.durationMs,
                  delayMs: trackTitle.delayMs,
                  accentColor: effectiveConfig.accentColor,
                  playbackRate: effectiveConfig.playbackRate,
                }}
              >
                <h1 className={`text-[50px] font-semibold leading-[1.16] ${tokens.headingClass}`}>
                  Định lý Thợ (Master Theorem) &amp; Phân tích Đệ quy
                </h1>
              </SlideMotionBlock>
            )}
          </div>

          {/* Track 2: KaTeX Formula (After Previous) */}
          <SlideMotionBlock
            sequenceId={trackFormula.id}
            animation={trackFormula.animation}
            trigger={trackFormula.trigger}
            order={trackFormula.order}
            config={{
              durationMs: trackFormula.durationMs,
              delayMs: trackFormula.delayMs,
              accentColor: effectiveConfig.accentColor,
              playbackRate: effectiveConfig.playbackRate,
            }}
            className={`rounded-2xl px-8 py-6 ${tokens.cardClass}`}
          >
            <SlideMathBlock
              latex="T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n), \quad a \ge 1,\; b > 1"
              displayMode={true}
              equationNumber="(3.1)"
              className="text-[28px]"
            />
          </SlideMotionBlock>

          {/* Bottom 2-Column Row: Track 3 (On Step 2) + Track 4 (With Previous) */}
          <div className="grid grid-cols-12 gap-6 items-stretch">
            <div className="col-span-7">
              <SlideMotionBlock
                sequenceId={trackHighlight.id}
                animation={trackHighlight.animation}
                trigger={trackHighlight.trigger}
                order={trackHighlight.order}
                config={{
                  durationMs: trackHighlight.durationMs,
                  delayMs: trackHighlight.delayMs,
                  accentColor: effectiveConfig.accentColor,
                  playbackRate: effectiveConfig.playbackRate,
                }}
                className={`h-full rounded-xl px-6 py-5 ${tokens.subtleCardClass}`}
              >
                <p className={`text-[12px] font-mono mb-1.5 ${tokens.mutedClass}`}>
                  03 · {trackHighlight.animation} · Step 2
                </p>
                <p className="text-[20px] font-semibold leading-[1.45]">
                  Khi f(n) = Θ(n^(log_b a)), công việc phân bổ cân bằng ở mọi tầng cây đệ quy.
                </p>
              </SlideMotionBlock>
            </div>

            <div className="col-span-5">
              <SlideMotionBlock
                sequenceId={trackNote.id}
                animation={trackNote.animation}
                trigger={trackNote.trigger}
                order={trackNote.order}
                config={{
                  durationMs: trackNote.durationMs,
                  delayMs: trackNote.delayMs,
                  accentColor: effectiveConfig.accentColor,
                  playbackRate: effectiveConfig.playbackRate,
                }}
                className={`h-full rounded-xl px-6 py-5 ${tokens.cardClass}`}
              >
                <p className={`text-[12px] font-mono mb-1.5 ${tokens.mutedClass}`}>
                  04 · {trackNote.animation} · With Prev (+{trackNote.delayMs}ms)
                </p>
                <p className={`text-[15px] leading-relaxed ${tokens.bodyClass}`}>
                  Chiều sâu cây đệ quy là log_b(n), dẫn tới độ phức tạp tổng thể Θ(n^d log n).
                </p>
              </SlideMotionBlock>
            </div>
          </div>
        </AnimationSequence>

        {/* Quiet Footer */}
        <div
          className={`pt-3 border-t flex items-center justify-between text-[12px] font-mono ${tokens.dividerClass} ${tokens.mutedClass}`}
        >
          <span>SLIDEKIT ANIMATION SEQUENCE ENGINE</span>
          <span>1280 × 720 · GPU COMPOSITED</span>
        </div>
      </div>
    );
  }

  // Standard Single / A-B Subject Sandbox Shell
  return (
    <div
      className={`w-full h-full relative overflow-hidden px-14 py-11 flex flex-col justify-between ${tokens.rootClass}`}
      data-stage-subject={subject}
      data-stage-animation={animation}
      data-backdrop={backdrop}
      style={backdropStyle}
    >
      {/* Top Minimal Slide Header */}
      <div
        className={`pb-3.5 border-b flex items-center justify-between text-[13px] font-mono ${tokens.dividerClass} ${tokens.mutedClass}`}
      >
        <span>
          {preset.name} · {preset.id}
        </span>
        <span className="tabular-nums">
          {preset.durationLabel} · {backdrop.toUpperCase()}
        </span>
      </div>

      {/* Main Subject Sandbox Stage */}
      <div className="flex-1 flex items-center justify-center py-4 min-h-0">
        {subject === 'typography' && (
          <div className="w-full max-w-[960px] space-y-6">
            <p
              className="text-[14px] font-mono font-semibold tracking-[0.06em]"
              style={{ color: effectiveConfig.accentColor }}
            >
              CHƯƠNG 02 · KIẾN TRÚC CHUYỂN ĐỘNG HỌC THUẬT
            </p>

            {KINETIC_MODES.has(animation as SlideKineticTextMode) ? (
              <SlideKineticText
                as="h1"
                mode={animation as SlideKineticTextMode}
                text={'Thiết kế Nhịp điệu Giảng dạy\nChuẩn Độ phân giải 1280×720'}
                config={effectiveConfig}
                trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                active={trigger === 'hover' ? undefined : isActive}
                replayKey={replayKey}
                className={`text-[62px] font-semibold leading-[1.14] ${tokens.headingClass}`}
              />
            ) : animation === 'ink-brush-underline' ? (
              <h1 className={`text-[60px] font-semibold leading-[1.18] ${tokens.headingClass}`}>
                Tạo điểm nhấn sắc nét cho{' '}
                <SlideMotionBlock
                  as="span"
                  animation="ink-brush-underline"
                  config={effectiveConfig}
                  trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                  active={trigger === 'hover' ? undefined : isActive}
                  replayKey={replayKey}
                  className="inline-block pb-2"
                >
                  Định lý Trọng tâm
                </SlideMotionBlock>{' '}
                trong bài giảng
              </h1>
            ) : (
              <SlideMotionBlock
                animation={animation}
                config={effectiveConfig}
                trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                active={trigger === 'hover' ? undefined : isActive}
                replayKey={replayKey}
                className="space-y-4"
              >
                <h1 className={`text-[60px] font-semibold leading-[1.15] ${tokens.headingClass}`}>
                  Thiết kế Nhịp điệu Giảng dạy Chuẩn 1280×720
                </h1>
                <p className={`text-[22px] leading-[1.55] max-w-[780px] ${tokens.bodyClass}`}>
                  Kiểm chứng độ sắc nét dấu thanh tiếng Việt, chân chữ descender và đường cong giảm
                  tốc vật lý ở cả tốc độ thực lẫn Slow-Mo 0.25x.
                </p>
              </SlideMotionBlock>
            )}

            {KINETIC_MODES.has(animation as SlideKineticTextMode) && (
              <p className={`text-[20px] leading-[1.55] max-w-[760px] ${tokens.bodyClass}`}>
                Hỗ trợ tách dòng, tách từ và tách grapheme Unicode nguyên vẹn không vỡ dấu thanh
                tiếng Việt; giải phóng CSS filter tức thì sau khi hoàn tất.
              </p>
            )}
          </div>
        )}

        {subject === 'math' && (
          <div className="w-full max-w-[940px] space-y-6">
            <div className="grid grid-cols-12 gap-6 items-stretch">
              {/* Primary KaTeX Theorem Card */}
              <div className="col-span-8">
                <SlideMotionBlock
                  animation={animation === 'number-counter-roll' ? 'float-in' : animation}
                  config={effectiveConfig}
                  trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                  active={trigger === 'hover' ? undefined : isActive}
                  replayKey={replayKey}
                  className={`h-full rounded-2xl p-9 flex flex-col justify-between gap-5 ${tokens.cardClass}`}
                >
                  <div className="flex items-center justify-between text-[13px] font-mono">
                    <span style={{ color: effectiveConfig.accentColor }} className="font-semibold">
                      ĐỊNH LÝ 2.4 · PHƯƠNG TRÌNH ĐỆ QUY
                    </span>
                    <span className={tokens.mutedClass}>KaTeX Display</span>
                  </div>

                  <SlideMathBlock
                    latex="T(n) = 2T\!\left(\frac{n}{2}\right) + \Theta(n \log n)"
                    displayMode={true}
                    equationNumber="(2.4)"
                    className="text-[30px]"
                  />

                  <p className={`text-[16px] leading-[1.6] ${tokens.bodyClass}`}>
                    Khung công thức giữ nguyên sắc nét vectơ ở mọi tỷ lệ thu phóng sân khấu và hiển
                    thị tức thì 100% khi xuất PDF (?print=1).
                  </p>
                </SlideMotionBlock>
              </div>

              {/* KPI Odometer Readout Card */}
              <div className="col-span-4 flex flex-col gap-5">
                <SlideMotionBlock
                  animation={animation}
                  config={effectiveConfig}
                  trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                  active={trigger === 'hover' ? undefined : isActive}
                  replayKey={replayKey}
                  className={`flex-1 rounded-2xl p-7 flex flex-col justify-between ${tokens.cardClass}`}
                >
                  <span className={`text-[12px] font-mono ${tokens.mutedClass}`}>
                    HIỆU SUẤT KHUNG HÌNH
                  </span>
                  <div className="text-[52px] font-bold font-mono tabular-nums leading-none tracking-tight">
                    {animation === 'number-counter-roll' ? (
                      <SlideMotionBlock
                        as="span"
                        animation="number-counter-roll"
                        config={effectiveConfig}
                        trigger="on-mount"
                        active={isActive}
                        replayKey={replayKey}
                      >
                        99.8%
                      </SlideMotionBlock>
                    ) : (
                      <span>99.8%</span>
                    )}
                  </div>
                  <span className={`text-[14px] ${tokens.bodyClass}`}>
                    Ổn định 60fps trên GPU compositor
                  </span>
                </SlideMotionBlock>

                <div className={`rounded-xl px-6 py-4 ${tokens.subtleCardClass}`}>
                  <div className="flex items-baseline justify-between font-mono text-[13px]">
                    <span className={tokens.mutedClass}>Độ phức tạp</span>
                    <span className="font-semibold">O(n log² n)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {subject === 'cards' && (
          <div className="w-full max-w-[1060px] grid grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: 'Vật lý Chuyển động',
                metric: '60 fps',
                summary:
                  'Đường cong Apple Quintic và damped spring loại bỏ hoàn toàn cảm giác giật cứng.',
              },
              {
                index: '02',
                title: 'Nhịp điệu Sư phạm',
                metric: 'Build Order',
                summary:
                  'Điều phối chặt chẽ On Step, With Previous và After Previous ngay trong SlideDeck.',
              },
              {
                index: '03',
                title: 'An toàn In Ấn PDF',
                metric: '?print=1',
                summary:
                  'Tự động hiển thị đầy đủ opacity 1 ở frame 0 và tôn trọng prefers-reduced-motion.',
              },
            ].map((card, idx) => {
              const isSpotlightMode = animation === 'scale-spotlight';
              const isSpotlightFocus = !isSpotlightMode || idx === 1;
              const perCardDelay =
                animation === 'stagger-cascade-grid'
                  ? (effectiveConfig.delayMs ?? 0) +
                    computeGridCascadeDelayMs(0, idx, effectiveConfig.staggerMs || 55)
                  : (effectiveConfig.delayMs ?? 0) + idx * (effectiveConfig.staggerMs || 65);

              return (
                <div
                  key={card.index}
                  className={
                    isSpotlightMode && !isSpotlightFocus
                      ? 'transition-opacity duration-300 opacity-45'
                      : 'transition-opacity duration-300 opacity-100'
                  }
                >
                  <SlideMotionBlock
                    animation={isSpotlightMode && !isSpotlightFocus ? 'dissolve-in' : animation}
                    config={{
                      ...effectiveConfig,
                      delayMs: isSpotlightMode ? (effectiveConfig.delayMs ?? 0) : perCardDelay,
                    }}
                    trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                    active={trigger === 'hover' ? undefined : isActive}
                    replayKey={replayKey}
                    className={`h-full min-h-[290px] rounded-2xl p-7 flex flex-col justify-between ${tokens.cardClass}`}
                  >
                    <div className="flex items-center justify-between font-mono text-[13px]">
                      <span style={{ color: effectiveConfig.accentColor }} className="font-bold">
                        {card.index}
                      </span>
                      <span className={tokens.mutedClass}>{card.metric}</span>
                    </div>

                    <div className="space-y-3 my-4">
                      <h2 className={`text-[24px] font-semibold leading-snug ${tokens.headingClass}`}>
                        {card.title}
                      </h2>
                      <p className={`text-[15px] leading-[1.6] ${tokens.bodyClass}`}>
                        {card.summary}
                      </p>
                    </div>

                    <div
                      className={`pt-3.5 border-t flex items-center justify-between text-[12px] font-mono ${tokens.dividerClass} ${tokens.mutedClass}`}
                    >
                      <span>{preset.id}</span>
                      <span className="tabular-nums">+{perCardDelay}ms</span>
                    </div>
                  </SlideMotionBlock>
                </div>
              );
            })}
          </div>
        )}

        {subject === 'svg-code' && (
          <div className="w-full max-w-[1100px] grid grid-cols-12 gap-7 items-center">
            {/* Left: SVG Geometry & Motion Path Lab */}
            <div className="col-span-6">
              <SlideDiagramFrame
                aspectRatio="4/3"
                figureNumber="Fig. 4.1"
                caption={
                  animation === 'line-draw-stroke'
                    ? 'Keynote Line Draw · pathLength 0 → 1'
                    : animation === 'path-arc-glide' ||
                        animation === 'path-orbit-loop' ||
                        animation === 'spring-magnet-snap'
                      ? 'Quỹ đạo tọa độ SlideMotionPathTrack (1280×720)'
                      : 'Sơ đồ hình học vectơ & đồ thị hội tụ'
                }
                viewportClassName={`rounded-2xl ${tokens.cardClass}`}
                captionClassName={tokens.mutedClass}
              >
                {animation === 'line-draw-stroke' ? (
                  <svg viewBox="0 0 480 340" className="w-full h-full p-4">
                    {/* Coordinate axes */}
                    <line
                      x1="44"
                      y1="292"
                      x2="444"
                      y2="292"
                      stroke={tokens.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(24,24,27,0.2)'}
                      strokeWidth="1.5"
                    />
                    <line
                      x1="44"
                      y1="36"
                      x2="44"
                      y2="292"
                      stroke={tokens.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(24,24,27,0.2)'}
                      strokeWidth="1.5"
                    />
                    {/* Animated Keynote Line Draw Paths */}
                    <SlideSvgPathDraw
                      d="M 56 268 C 144 252, 200 112, 294 128 S 392 56, 434 52"
                      stroke={effectiveConfig.accentColor}
                      strokeWidth={3.5}
                      showPenTip={true}
                      config={effectiveConfig}
                      active={isActive}
                      replayKey={replayKey}
                    />
                    <SlideSvgPathDraw
                      d="M 56 276 Q 210 248 434 148"
                      stroke={tokens.isDark ? '#94A3B8' : '#64748B'}
                      strokeWidth={2}
                      strokeDasharray="6 6"
                      showPenTip={false}
                      config={{
                        ...effectiveConfig,
                        delayMs: (effectiveConfig.delayMs ?? 0) + 180,
                      }}
                      active={isActive}
                      replayKey={replayKey}
                    />
                  </svg>
                ) : animation === 'path-arc-glide' ||
                  animation === 'path-orbit-loop' ||
                  animation === 'spring-magnet-snap' ? (
                  <div className="w-full h-full flex items-center justify-center relative">
                    <SlideMotionPathTrack
                      mode={
                        animation === 'path-orbit-loop'
                          ? 'orbit'
                          : animation === 'spring-magnet-snap'
                            ? 'waypoints'
                            : 'arc'
                      }
                      from={{ x: -116, y: 36 }}
                      to={{ x: 92, y: -12 }}
                      curvaturePx={74}
                      radiusX={92}
                      radiusY={52}
                      waypoints={[
                        { x: -112, y: 38 },
                        { x: -18, y: -48 },
                        { x: 96, y: 12 },
                      ]}
                      showGuidePath={true}
                      config={effectiveConfig}
                      trigger={animation === 'path-orbit-loop' ? 'loop' : 'on-mount'}
                      active={isActive}
                      replayKey={replayKey}
                    >
                      <div
                        className="px-4 py-2.5 rounded-xl font-mono text-[14px] font-semibold shadow-md border"
                        style={{
                          backgroundColor: effectiveConfig.accentColor,
                          color: '#FFFFFF',
                          borderColor: 'rgba(255,255,255,0.28)',
                        }}
                      >
                        Node Δ(t)
                      </div>
                    </SlideMotionPathTrack>
                  </div>
                ) : (
                  <SlideMotionBlock
                    animation={animation}
                    config={effectiveConfig}
                    trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                    active={trigger === 'hover' ? undefined : isActive}
                    replayKey={replayKey}
                    className="w-full h-full flex items-center justify-center p-6"
                  >
                    <svg viewBox="0 0 440 280" className="w-full h-full">
                      <rect
                        x="28"
                        y="98"
                        width="108"
                        height="64"
                        rx="10"
                        fill="none"
                        stroke={effectiveConfig.accentColor}
                        strokeWidth="2.5"
                      />
                      <text
                        x="82"
                        y="135"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="14"
                        className="font-mono"
                      >
                        Input X
                      </text>
                      <path
                        d="M 136 130 L 182 130"
                        stroke={effectiveConfig.accentColor}
                        strokeWidth="2"
                      />
                      <rect
                        x="182"
                        y="82"
                        width="116"
                        height="96"
                        rx="12"
                        fill={effectiveConfig.accentColor}
                        fillOpacity="0.14"
                        stroke={effectiveConfig.accentColor}
                        strokeWidth="2.5"
                      />
                      <text
                        x="240"
                        y="135"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="14"
                        fontWeight="600"
                        className="font-mono"
                      >
                        Transform
                      </text>
                      <path
                        d="M 298 130 L 336 130"
                        stroke={effectiveConfig.accentColor}
                        strokeWidth="2"
                      />
                      <circle
                        cx="374"
                        cy="130"
                        r="36"
                        fill="none"
                        stroke={effectiveConfig.accentColor}
                        strokeWidth="2.5"
                      />
                      <text
                        x="374"
                        y="135"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="14"
                        className="font-mono"
                      >
                        f(X)
                      </text>
                    </svg>
                  </SlideMotionBlock>
                )}
              </SlideDiagramFrame>
            </div>

            {/* Right: SlideCodeBlock with live Algorithm Line Tracer */}
            <div className="col-span-6">
              <SlideMotionBlock
                animation={animation === 'code-line-spotlight' ? 'appear' : animation}
                config={effectiveConfig}
                trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                active={trigger === 'hover' ? undefined : isActive}
                replayKey={replayKey}
              >
                <SlideCodeBlock
                  code={DEMO_CODE}
                  title="divide-and-conquer.ts"
                  language="typescript"
                  highlightLines={
                    CODE_SPOTLIGHT_RANGES[stepCycle % CODE_SPOTLIGHT_RANGES.length]
                  }
                  enableSpotlight={true}
                  className={tokens.codeClass}
                  headerClassName={tokens.codeHeaderClass}
                />
              </SlideMotionBlock>
              <p className={`mt-2.5 text-[12px] font-mono ${tokens.mutedClass}`}>
                Nhấn &ldquo;Bước tiếp&rdquo; để trượt thanh Spotlight qua dòng 1-2 → 4-6 → 8.
              </p>
            </div>
          </div>
        )}

        {subject === 'full-slide' && (
          <div className="w-full max-w-[1120px] grid grid-cols-12 gap-8 items-center">
            <div className="col-span-7 space-y-5">
              <p
                className="text-[13px] font-mono font-semibold tracking-[0.06em]"
                style={{ color: effectiveConfig.accentColor }}
              >
                BỐI CẢNH SLIDE TOÀN KHUNG · {backdrop.toUpperCase()}
              </p>

              {KINETIC_MODES.has(animation as SlideKineticTextMode) ? (
                <SlideKineticText
                  as="h1"
                  mode={animation as SlideKineticTextMode}
                  text={'Biên đạo Vật thể Tinh tế\ncho Bài giảng Trực quan'}
                  config={effectiveConfig}
                  trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                  active={trigger === 'hover' ? undefined : isActive}
                  replayKey={replayKey}
                  className={`text-[48px] font-semibold leading-[1.16] ${tokens.headingClass}`}
                />
              ) : (
                <h1 className={`text-[48px] font-semibold leading-[1.16] ${tokens.headingClass}`}>
                  Biên đạo Vật thể Tinh tế cho Bài giảng Trực quan
                </h1>
              )}

              <p className={`text-[18px] leading-[1.6] ${tokens.bodyClass}`}>
                Đánh giá độ tương phản, trọng lượng thị giác và nhịp thở của hoạt ảnh đặt trực tiếp
                trên tỷ lệ chuẩn 1280×720 trước khi đưa vào tệp MDX.
              </p>

              <div className={`pt-3 flex items-center gap-6 text-[13px] font-mono ${tokens.mutedClass}`}>
                <span>Preset: {preset.id}</span>
                <span aria-hidden="true">·</span>
                <span>Phase: {preset.phase}</span>
                <span aria-hidden="true">·</span>
                <span>Default: {preset.defaultDurationMs}ms</span>
              </div>
            </div>

            <div className="col-span-5">
              <SlideMotionBlock
                animation={animation}
                config={effectiveConfig}
                trigger={trigger === 'hover' ? 'hover' : 'on-mount'}
                active={trigger === 'hover' ? undefined : isActive}
                replayKey={replayKey}
                className={`rounded-2xl p-8 space-y-5 ${tokens.cardClass}`}
              >
                <div className="flex items-center justify-between font-mono text-[12px]">
                  <span style={{ color: effectiveConfig.accentColor }} className="font-semibold">
                    TRỌNG TÂM THỬ NGHIỆM
                  </span>
                  <span className={tokens.mutedClass}>GPU 60fps</span>
                </div>

                <SlideMathBlock
                  latex="\nabla_{\theta}\mathcal{L}(\theta) = \frac{1}{m}\sum_{i=1}^{m}\nabla_{\theta}\ell(f_{\theta}(x_i), y_i)"
                  displayMode={true}
                  className="text-[20px]"
                />

                <p className={`text-[14px] leading-relaxed ${tokens.bodyClass}`}>
                  Mọi biến đổi hình học, clip-path và ánh sáng đều chạy trực tiếp trên lớp tổng hợp
                  GPU không làm xô lệch lưới chữ xung quanh.
                </p>
              </SlideMotionBlock>
            </div>
          </div>
        )}
      </div>

      {/* Quiet Bottom Slide Footer */}
      <div
        className={`pt-3 border-t flex items-center justify-between text-[12px] font-mono ${tokens.dividerClass} ${tokens.mutedClass}`}
      >
        <span>SLIDEKIT ANIMATION ENGINE V2</span>
        <span>
          {trigger === 'hover'
            ? 'DI CHUỘT VÀO VẬT THỂ ĐỂ KÍCH HOẠT'
            : isActive
              ? 'TRẠNG THÁI: ACTIVE'
              : 'TRẠNG THÁI: CHỜ STEP'}
        </span>
      </div>
    </div>
  );
}
