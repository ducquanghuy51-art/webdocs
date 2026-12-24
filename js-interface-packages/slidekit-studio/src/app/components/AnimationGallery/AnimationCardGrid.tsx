import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import type { AnimationName, AnimationPreset, SlideStyleTag } from '../../../lib';
import { formatAnimationOriginLabel, formatAnimationPhaseLabel } from './galleryUtils';

export interface AnimationCardGridProps {
  presets: AnimationPreset[];
  activeAnimationA: AnimationName;
  activeAnimationB: AnimationName;
  compareMode: boolean;
  onSelectA: (id: AnimationName) => void;
  onSelectB: (id: AnimationName) => void;
  onResetFilters?: () => void;
}

const STYLE_SWATCH_META: Record<SlideStyleTag, { label: string; dotClass: string }> = {
  'academic-editorial': { label: 'Academic Editorial', dotClass: 'bg-[#D6CFC2] border-[#A89F8D]' },
  'obsidian-kinetic': { label: 'Obsidian Kinetic', dotClass: 'bg-[#0F172A] border-sky-400/70' },
  'blueprint-studio': { label: 'Blueprint Studio', dotClass: 'bg-[#EA580C] border-[#EA580C]' },
};

/**
 * Compact 54×34 hover micro-preview showing each object animation's core visual gesture.
 */
function AnimationMicroPreview({
  preset,
  playing,
  isDarkCard,
}: {
  preset: AnimationPreset;
  playing: boolean;
  isDarkCard: boolean;
}) {
  const loopTransition = playing
    ? {
        duration: 1.25,
        repeat: Infinity,
        repeatDelay: 0.4,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }
    : { duration: 0.2 };

  const frameClass = `relative w-[56px] h-[34px] rounded-[6px] overflow-hidden shrink-0 border flex items-center justify-center ${
    isDarkCard ? 'border-white/20 bg-zinc-800/90' : 'border-zinc-200 bg-zinc-100/90'
  }`;

  // Dedicated SVG Line Draw & Ink Underline miniature
  if (preset.id === 'line-draw-stroke' || preset.id === 'ink-brush-underline') {
    const strokeHex =
      preset.id === 'ink-brush-underline'
        ? isDarkCard
          ? '#FBBF24'
          : '#D97706'
        : isDarkCard
          ? '#38BDF8'
          : '#0284C7';
    return (
      <div aria-hidden="true" className={frameClass}>
        <svg viewBox="0 0 56 34" className="w-full h-full">
          <motion.path
            d={
              preset.id === 'ink-brush-underline'
                ? 'M 8 23 Q 28 18 48 22'
                : 'M 8 25 Q 22 6 34 16 T 49 9'
            }
            fill="none"
            stroke={strokeHex}
            strokeWidth={preset.id === 'ink-brush-underline' ? 2.8 : 2.2}
            strokeLinecap="round"
            animate={playing ? { pathLength: [0, 1] } : { pathLength: 1 }}
            transition={loopTransition}
          />
        </svg>
      </div>
    );
  }

  // Dedicated Orbit / Arc / Waypoint motion path miniature
  if (
    preset.id === 'path-arc-glide' ||
    preset.id === 'path-orbit-loop' ||
    preset.id === 'spring-magnet-snap'
  ) {
    const dotMotion = !playing
      ? { x: 0, y: 0 }
      : preset.id === 'path-orbit-loop'
        ? { x: [0, 13, 0, -13, 0], y: [-7, 0, 7, 0, -7] }
        : preset.id === 'spring-magnet-snap'
          ? { x: [-15, -3, 12], y: [5, -6, 0] }
          : { x: [-15, 0, 14], y: [7, -8, 1] };

    return (
      <div aria-hidden="true" className={frameClass}>
        <svg viewBox="0 0 56 34" className="absolute inset-0 w-full h-full">
          {preset.id === 'path-orbit-loop' ? (
            <ellipse
              cx="28"
              cy="17"
              rx="13"
              ry="7"
              fill="none"
              stroke={isDarkCard ? 'rgba(255,255,255,0.22)' : 'rgba(24,24,27,0.2)'}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          ) : (
            <path
              d="M 13 24 Q 28 7 42 18"
              fill="none"
              stroke={isDarkCard ? 'rgba(255,255,255,0.22)' : 'rgba(24,24,27,0.2)'}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          )}
        </svg>
        <motion.span
          animate={dotMotion}
          transition={loopTransition}
          className={`w-2.5 h-2.5 rounded-full ${
            isDarkCard ? 'bg-sky-300' : 'bg-zinc-900'
          }`}
        />
      </div>
    );
  }

  // Dedicated 3-bar Stagger Grid / Code Line Spotlight miniature
  if (preset.id === 'stagger-cascade-grid' || preset.id === 'code-line-spotlight') {
    const isCode = preset.id === 'code-line-spotlight';
    return (
      <div aria-hidden="true" className={`${frameClass} px-2`}>
        {isCode ? (
          <div className="w-full space-y-1 relative">
            <motion.div
              animate={playing ? { y: [0, 7, 14, 0] } : { y: 0 }}
              transition={loopTransition}
              className={`absolute left-0 right-0 top-0 h-[5px] rounded-[2px] ${
                isDarkCard ? 'bg-sky-400/35' : 'bg-sky-500/25'
              }`}
            />
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className={`h-[3px] rounded-full ${
                  row === 1 ? 'w-9' : row === 2 ? 'w-7' : 'w-10'
                } ${isDarkCard ? 'bg-zinc-500' : 'bg-zinc-400'}`}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((col) => (
              <motion.span
                key={col}
                animate={playing ? { opacity: [0.15, 1], y: [6, 0] } : { opacity: 1, y: 0 }}
                transition={
                  playing
                    ? { ...loopTransition, delay: col * 0.1 }
                    : { duration: 0.2 }
                }
                className={`w-3 h-4 rounded-[3px] ${
                  isDarkCard ? 'bg-sky-300/80' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Generic animated token card tailored to phase & preset
  const getTokenAnimation = () => {
    if (!playing) {
      return {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      };
    }

    if (preset.phase === 'exit') {
      switch (preset.id) {
        case 'fly-out':
          return { x: [0, 22], opacity: [1, 0] };
        case 'scale-vanish':
          return { scale: [1, 0.65], opacity: [1, 0] };
        case 'wipe-dismiss':
          return { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'] };
        case 'collapse-fold-out':
          return { rotateX: [0, 72], opacity: [1, 0] };
        default:
          return { opacity: [1, 0], scale: [1, 1.05] };
      }
    }

    if (preset.phase === 'emphasis') {
      switch (preset.id) {
        case 'jiggle-attention':
          return { rotate: [0, -7, 7, -4, 0] };
        case 'levitate-float':
          return { y: [0, -4, 0, 3, 0] };
        case 'scale-spotlight':
        case 'pulse-glow':
          return { scale: [1, 1.18, 1] };
        case 'highlighter-sweep':
        case 'border-beam-trace':
        case 'color-shift-accent':
          return { scale: [1, 1.06, 1], opacity: [0.75, 1, 0.75] };
        default:
          return { y: [3, 0], opacity: [0.5, 1] };
      }
    }

    // Entrance & Signature
    switch (preset.id) {
      case 'fly-in':
        return { x: [-22, 0], opacity: [0, 1] };
      case 'keynote-pop':
      case 'scale-expand':
        return { scale: [0.6, 1.08, 1], opacity: [0, 1, 1] };
      case 'wipe-reveal':
      case 'math-term-unfold':
        return { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'] };
      case 'split-open':
        return { clipPath: ['inset(0% 50% 0% 50%)', 'inset(0% 0% 0% 0%)'] };
      case 'anvil-impact':
      case 'drop-bounce':
        return { y: [-16, 2, 0], scale: [1.14, 0.96, 1], opacity: [0, 1, 1] };
      case 'flip-3d-in':
      case 'origami-card-unfold':
      case 'magnetic-card-tilt-in':
        return { rotateX: [-72, 0], opacity: [0.15, 1] };
      case 'editorial-mask-rise':
        return { y: [14, 0], opacity: [0.1, 1] };
      default:
        return { y: [8, 0], opacity: [0, 1] };
    }
  };

  const tokenClass =
    preset.id === 'blueprint-draft-trace'
      ? 'w-7 h-4 rounded-[3px] border border-dashed border-[#EA580C] bg-[#EA580C]/15'
      : preset.id === 'highlighter-sweep'
        ? 'w-8 h-3 rounded-[2px] bg-amber-400/75'
        : preset.id === 'liquid-glass-shimmer'
          ? 'w-7 h-4 rounded-[4px] border border-sky-300/80 bg-sky-400/25'
          : isDarkCard
            ? 'w-7 h-4 rounded-[4px] bg-sky-300/90'
            : 'w-7 h-4 rounded-[4px] bg-zinc-900';

  return (
    <div aria-hidden="true" className={frameClass} style={{ perspective: '160px' }}>
      <motion.div
        animate={getTokenAnimation()}
        transition={loopTransition}
        className={tokenClass}
      />
    </div>
  );
}

export function AnimationCardGrid({
  presets,
  activeAnimationA,
  activeAnimationB,
  compareMode,
  onSelectA,
  onSelectB,
  onResetFilters,
}: AnimationCardGridProps) {
  const [hoveredId, setHoveredId] = useState<AnimationName | null>(null);

  if (presets.length === 0) {
    return (
      <div className="p-8 text-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/70">
        <p className="text-[13px] font-medium text-zinc-700">
          Không tìm thấy hoạt ảnh phù hợp với bộ lọc hiện tại.
        </p>
        <p className="text-[11.5px] text-zinc-500 mt-1">
          Thử xóa từ khóa hoặc đặt lại bộ lọc để xem đủ 42 hiệu ứng.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 h-7 px-3 rounded-lg bg-zinc-900 text-white text-[11.5px] font-medium hover:bg-zinc-800 transition-colors"
          >
            Đặt lại bộ lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {presets.map((preset) => {
        const isA = activeAnimationA === preset.id;
        const isB = compareMode && activeAnimationB === preset.id;
        const isHovered = hoveredId === preset.id;

        return (
          <div
            key={preset.id}
            onMouseEnter={() => setHoveredId(preset.id)}
            onMouseLeave={() => setHoveredId((prev) => (prev === preset.id ? null : prev))}
            className={`group relative rounded-xl border transition-colors ${
              isA
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : isB
                  ? 'border-sky-600 bg-sky-50/60 text-zinc-900'
                  : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50/70 text-zinc-900'
            }`}
          >
            <button
              type="button"
              data-animation-preset={preset.id}
              onClick={() => onSelectA(preset.id)}
              className="w-full text-left p-3.5 block"
            >
              <div className="flex items-start gap-3">
                <AnimationMicroPreview
                  preset={preset}
                  playing={isHovered || isA}
                  isDarkCard={isA}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-semibold truncate">{preset.name}</span>
                    <span
                      className={`font-mono text-[10.5px] tabular-nums shrink-0 ${
                        isA ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      {preset.durationLabel}
                    </span>
                  </div>

                  {/* Clean unboxed metadata row */}
                  <div
                    className={`mt-0.5 flex items-center gap-1.5 text-[11px] font-mono truncate ${
                      isA ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    <span className={isA ? 'text-sky-300 truncate' : 'text-zinc-700 truncate'}>
                      {preset.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0">{formatAnimationOriginLabel(preset.origin)}</span>
                    {formatAnimationOriginLabel(preset.origin) !==
                      formatAnimationPhaseLabel(preset.phase) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{formatAnimationPhaseLabel(preset.phase)}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <p
                className={`mt-2 text-[11.5px] leading-relaxed line-clamp-2 ${
                  isA ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {preset.description}
              </p>

              <div
                className={`mt-2.5 pt-2 border-t flex items-center justify-between gap-2 text-[10.5px] ${
                  isA ? 'border-white/10 text-zinc-400' : 'border-zinc-100 text-zinc-500'
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {preset.recommendedStyles.map((styleTag) => (
                    <span
                      key={styleTag}
                      title={`Phù hợp: ${STYLE_SWATCH_META[styleTag].label}`}
                      className={`w-2.5 h-2.5 rounded-full border shrink-0 ${STYLE_SWATCH_META[styleTag].dotClass}`}
                    />
                  ))}
                  <span className="truncate">{preset.tagline.split('·')[0].trim()}</span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 font-medium shrink-0 whitespace-nowrap ${
                    isA ? 'text-white' : 'text-zinc-700'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  {compareMode ? (isA ? 'Đang là A' : 'Chọn A') : 'Chạy thử'}
                </span>
              </div>
            </button>

            {/* Quick Assign to Stage B when A/B Compare Mode is active */}
            {compareMode && (
              <div className="px-3.5 pb-2.5 flex items-center justify-end">
                <button
                  type="button"
                  data-assign-anim-b={preset.id}
                  onClick={() => onSelectB(preset.id)}
                  className={`h-6 px-2.5 rounded-md font-mono text-[10.5px] font-semibold transition-colors whitespace-nowrap ${
                    isB
                      ? 'bg-sky-600 text-white'
                      : isA
                        ? 'bg-white/15 text-zinc-200 hover:bg-white/25'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-sky-600 hover:text-white'
                  }`}
                >
                  {isB ? 'Đang chạy ở B ✓' : 'Gán vào Stage B'}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
