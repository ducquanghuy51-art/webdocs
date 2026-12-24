import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import type { SlideStyleTag, TransitionName, TransitionPreset } from '../../../lib';
import { formatOriginBadge } from './galleryUtils';

export interface TransitionCardGridProps {
  presets: TransitionPreset[];
  activeTransitionA: TransitionName;
  activeTransitionB: TransitionName;
  compareMode: boolean;
  onSelectA: (id: TransitionName) => void;
  onSelectB: (id: TransitionName) => void;
}

const STYLE_DOT_META: Record<SlideStyleTag, { label: string; dotClass: string }> = {
  'academic-editorial': { label: 'Academic Editorial', dotClass: 'bg-[#D6CFC2] border-[#A89F8D]' },
  'obsidian-kinetic': { label: 'Obsidian Kinetic', dotClass: 'bg-[#0F172A] border-sky-400/70' },
  'blueprint-studio': { label: 'Blueprint Studio', dotClass: 'bg-[#EA580C] border-[#EA580C]' },
};

/**
 * Miniature 16:9 `A -> B` trajectory preview animated cleanly on card hover or active selection.
 */
function TransitionMicroPreview({
  preset,
  playing,
  isDarkCard,
}: {
  preset: TransitionPreset;
  playing: boolean;
  isDarkCard: boolean;
}) {
  const loopTransition = playing
    ? {
        duration: 1.25,
        repeat: Infinity,
        repeatDelay: 0.45,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }
    : { duration: 0.2 };

  const getIncomingAnim = () => {
    if (!playing) return { x: 0, y: 0, scale: 1, opacity: 1, rotateY: 0, clipPath: 'inset(0% 0% 0% 0%)' };
    switch (preset.id) {
      case 'vertical-lift':
      case 'parallax-depth-deck':
        return { y: ['100%', '0%'], opacity: [0.4, 1] };
      case 'cube-rotate':
      case 'flip-card':
      case 'carousel-orbit':
        return { rotateY: [80, 0], x: ['50%', '0%'], opacity: [0.2, 1] };
      case 'doorway':
      case 'drape-curtain':
      case 'origami-fold':
      case 'split-curtain':
        return { clipPath: ['inset(0% 48% 0% 48%)', 'inset(0% 0% 0% 0%)'], opacity: [0.5, 1] };
      case 'iris-aperture':
      case 'liquid-ink-bloom':
        return { clipPath: ['circle(0% at 50% 50%)', 'circle(90% at 50% 50%)'], opacity: [0.6, 1] };
      case 'wipe-linear':
      case 'glass-prism-refract':
      case 'blueprint-scanline':
        return { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'] };
      case 'zoom-blur':
      case 'match-zoom-portal':
      case 'fade-scale':
        return { scale: [0.74, 1], opacity: [0, 1] };
      case 'magic-move':
        return { x: ['-26%', '0%'], scale: [0.76, 1] };
      case 'cross-dissolve':
      case 'fade-through-black':
        return { opacity: [0, 1] };
      default:
        return { x: ['100%', '0%'], opacity: [0.5, 1] };
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`relative w-[54px] h-[32px] rounded-[5px] overflow-hidden shrink-0 border ${
        isDarkCard ? 'border-white/20 bg-zinc-800' : 'border-zinc-200 bg-zinc-100'
      }`}
      style={{ perspective: '160px' }}
    >
      {/* Base Slide A */}
      <div className="absolute inset-0 bg-[#FAF8F4] flex items-center justify-center text-[8px] font-mono font-bold text-zinc-500">
        A
      </div>
      {/* Animated Slide B */}
      <motion.div
        animate={getIncomingAnim()}
        transition={loopTransition}
        className={`absolute inset-0 flex items-center justify-center text-[8px] font-mono font-bold ${
          preset.id === 'blueprint-scanline'
            ? 'bg-[#F4F6F9] text-[#EA580C] border-l-2 border-[#EA580C]'
            : preset.id === 'glass-prism-refract'
              ? 'bg-[#0F172A] text-cyan-300 border-l-2 border-cyan-300'
              : 'bg-[#111827] text-sky-300'
        }`}
      >
        B
      </motion.div>
    </div>
  );
}

export function TransitionCardGrid({
  presets,
  activeTransitionA,
  activeTransitionB,
  compareMode,
  onSelectA,
  onSelectB,
}: TransitionCardGridProps) {
  const [hoveredId, setHoveredId] = useState<TransitionName | null>(null);

  if (presets.length === 0) {
    return (
      <div className="p-8 text-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/70">
        <p className="text-[13px] font-medium text-zinc-700">
          Không tìm thấy hiệu ứng phù hợp với bộ lọc hiện tại.
        </p>
        <p className="text-[11.5px] text-zinc-500 mt-1">
          Thử xóa từ khóa tìm kiếm hoặc chọn lại &ldquo;Tất cả&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {presets.map((preset) => {
        const isA = activeTransitionA === preset.id;
        const isB = compareMode && activeTransitionB === preset.id;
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
              data-transition-preset={preset.id}
              onClick={() => onSelectA(preset.id)}
              className="w-full text-left p-3.5 block"
            >
              <div className="flex items-start gap-3">
                <TransitionMicroPreview
                  preset={preset}
                  playing={isHovered || isA}
                  isDarkCard={isA}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[13.5px] font-semibold truncate">{preset.name}</span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                        isA ? 'bg-white/15 text-zinc-200' : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {formatOriginBadge(preset.origin)}
                    </span>
                  </div>

                  <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={isA ? 'text-sky-300 truncate' : 'text-zinc-500 truncate'}>
                      {preset.id}
                    </span>
                    <span className="tabular-nums text-zinc-400 shrink-0">
                      {preset.durationLabel}
                    </span>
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
                      title={`Phù hợp: ${STYLE_DOT_META[styleTag].label}`}
                      className={`w-2.5 h-2.5 rounded-full border shrink-0 ${STYLE_DOT_META[styleTag].dotClass}`}
                    />
                  ))}
                  <span className="truncate">{preset.tagline.split('·')[0].trim()}</span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 font-medium shrink-0 ${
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
                  data-assign-compare-b={preset.id}
                  onClick={() => onSelectB(preset.id)}
                  className={`h-6 px-2.5 rounded-md font-mono text-[10.5px] font-semibold transition-colors ${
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
