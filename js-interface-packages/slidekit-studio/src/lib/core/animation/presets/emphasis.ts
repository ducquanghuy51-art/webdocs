import type { AnimationPreset, EmphasisAnimationName } from '../types';

export const EMPHASIS_ANIMATION_PRESETS: Record<EmphasisAnimationName, AnimationPreset> = {
  'pulse-glow': {
    id: 'pulse-glow',
    name: 'Keynote Pulse',
    tagline: 'Nhịp phóng đàn hồi kèm quầng sáng màu nhấn thu hút chú ý tức thì',
    description:
      'Phóng nhẹ đối tượng theo 1 nhịp thở chuẩn Apple Keynote đồng bộ vòng hào quang dịu quanh viền, giữ nguyên trạng thái hiển thị trước và sau nhấn.',
    durationLabel: '620ms · Pulse',
    phase: 'emphasis',
    origin: 'both',
    targetKinds: ['any', 'card', 'math', 'svg-diagram'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 620,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const peakScale = Number((1 + 0.045 * ctx.intensity).toFixed(4));
      const glowRadius = Math.round(24 * ctx.intensity);
      return {
        inactive: {
          opacity: 1,
          scale: 1,
          boxShadow: '0 0 0 0px rgba(0,0,0,0)',
        },
        active: {
          opacity: 1,
          scale: [1, peakScale, 1],
          boxShadow: [
            `0 0 0 0px ${ctx.accentColor}00`,
            `0 0 ${glowRadius}px 3px ${ctx.accentColor}55`,
            `0 0 0 0px ${ctx.accentColor}00`,
          ],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.45, 1],
            ease: [0.22, 1, 0.36, 1],
            repeat: ctx.repeat,
          },
        },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'scale-spotlight': {
    id: 'scale-spotlight',
    name: 'Spotlight Focus',
    tagline: 'Đẩy đối tượng trọng tâm nổi khối scale 1.045 với bóng đổ chiều sâu',
    description:
      'Nâng khối đang thuyết trình tiến gần mắt người xem kèm viền nhấn và bóng đổ sâu sắc nét, giúp tách biệt rõ luận điểm trọng tâm trong lưới thẻ.',
    durationLabel: '480ms · Quintic',
    phase: 'emphasis',
    origin: 'keynote',
    targetKinds: ['card', 'math', 'svg-diagram', 'any'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 480,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const focusScale = Number((1 + 0.042 * ctx.intensity).toFixed(4));
      const liftY = Number((-3 * ctx.intensity).toFixed(2));
      return {
        inactive: {
          opacity: 1,
          scale: 1,
          y: 0,
          boxShadow: '0 0 0 0px rgba(0,0,0,0)',
        },
        active: {
          opacity: 1,
          scale: focusScale,
          y: liftY,
          boxShadow: `0 18px 36px -14px rgba(15, 23, 42, 0.28), 0 0 0 2px ${ctx.accentColor}99`,
        },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'jiggle-attention': {
    id: 'jiggle-attention',
    name: 'Keynote Jiggle / Teeter',
    tagline: 'Nghiêng lắc vi mô nhanh gọn nhắc chú ý điều kiện biên',
    description:
      'Tái hiện chuẩn Keynote Jiggle & PowerPoint Teeter với biên độ góc nhỏ gọn [-2.6°, +2.6°, 0°], thu hút ánh nhìn tức thì mà không làm nhòe chữ.',
    durationLabel: '520ms · Teeter',
    phase: 'emphasis',
    origin: 'both',
    targetKinds: ['card', 'math', 'text', 'any'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio', 'obsidian-kinetic'],
    defaultDurationMs: 520,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const angle = Number((2.6 * ctx.intensity).toFixed(2));
      return {
        inactive: { opacity: 1, rotate: 0, scale: 1 },
        active: {
          opacity: 1,
          rotate: [0, -angle, angle, -angle * 0.62, angle * 0.35, 0],
          scale: [1, 1.018, 1.018, 1.01, 1, 1],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.2, 0.42, 0.64, 0.84, 1],
            ease: 'easeInOut',
            repeat: ctx.repeat,
          },
        },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'highlighter-sweep': {
    id: 'highlighter-sweep',
    name: 'Editorial Marker Sweep',
    tagline: 'Quét dải bút dạ quang học thuật bán trong suốt phía sau câu chốt',
    description:
      'Kéo mượt một lớp mực đánh dấu màu nhấn từ trái sang phải phía sau định lý hoặc công thức mà vẫn giữ trọn độ tương phản sắc nét của chữ.',
    durationLabel: '540ms · Marker',
    phase: 'emphasis',
    origin: 'signature',
    targetKinds: ['text', 'math', 'card', 'any'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 540,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'highlighter-sweep',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: { opacity: 1, scale: 1 },
      active: { opacity: 1, scale: 1 },
    }),
  },

  'border-beam-trace': {
    id: 'border-beam-trace',
    name: 'Luminous Border Trace',
    tagline: 'Vệt sáng quang học chạy dọc quanh chu vi viền thẻ đang kích hoạt',
    description:
      'Tia sáng conic-gradient xoay mượt dọc mép viền 1.5px chuẩn thẩm mỹ VisionOS và UI kỹ thuật, đánh dấu khối đang được phân tích.',
    durationLabel: '920ms · Optical',
    phase: 'emphasis',
    origin: 'signature',
    targetKinds: ['card', 'math', 'code', 'svg-diagram'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 920,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    overlayKind: 'border-beam-trace',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: { opacity: 1, scale: 1 },
      active: { opacity: 1, scale: 1 },
    }),
  },

  'color-shift-accent': {
    id: 'color-shift-accent',
    name: 'Chromatic Accent Shift',
    tagline: 'Chuyển mượt viền và lớp sắc màu nhấn khi tiến tới bước giải tương ứng',
    description:
      'Tô nổi trạng thái đang hoạt động bằng đường viền và sắc nền màu nhấn đồng bộ StepContext, thay thế hiệu ứng Object Color khô cứng.',
    durationLabel: '460ms · Quintic',
    phase: 'emphasis',
    origin: 'both',
    targetKinds: ['card', 'math', 'text', 'code', 'any'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio', 'obsidian-kinetic'],
    defaultDurationMs: 460,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    overlayKind: 'color-shift-accent',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => ({
      inactive: { opacity: 1, scale: 1 },
      active: {
        opacity: 1,
        scale: Number((1 + 0.012 * ctx.intensity).toFixed(4)),
      },
    }),
  },

  'levitate-float': {
    id: 'levitate-float',
    name: 'Ambient Levitation',
    tagline: 'Chuyển động sin nổi bồng bềnh biên độ siêu nhỏ cho minh họa nổi',
    description:
      'Dao động dọc êm ái trong biên độ ±5px tạo sức sống không gian nhẹ nhàng cho sơ đồ, huy hiệu hoặc thẻ điểm nhấn mà không gây chóng mặt.',
    durationLabel: '2200ms · Ambient',
    phase: 'emphasis',
    origin: 'signature',
    targetKinds: ['svg-diagram', 'card', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    defaultDurationMs: 2200,
    defaultDirection: 'up',
    defaultDistancePx: 5,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const amp = Number((Math.min(12, Math.max(3, ctx.distancePx || 5)) * ctx.intensity).toFixed(2));
      const loopRepeat =
        ctx.printMode || ctx.reducedMotion
          ? 0
          : ctx.repeat > 0
            ? ctx.repeat
            : Number.POSITIVE_INFINITY;
      return {
        inactive: { opacity: 1, y: 0 },
        active: {
          opacity: 1,
          y: [0, -amp, 0, amp, 0],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            ease: 'easeInOut',
            repeat: loopRepeat,
          },
        },
      };
    },
  },

  'number-counter-roll': {
    id: 'number-counter-roll',
    name: 'Odometer KPI Roll',
    tagline: 'Lăn tăng số liệu mượt ease-out với tabular-nums cố định độ rộng',
    description:
      'Tự động phân tích và lăn tăng giá trị số liệu (%, ms, tiền tệ, thống kê) mượt mà không giật khung chữ, tạo cảm giác trực quan chuẩn Apple Keynote.',
    durationLabel: '850ms · Odometer',
    phase: 'emphasis',
    origin: 'keynote',
    targetKinds: ['text', 'card', 'math'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio', 'academic-editorial'],
    defaultDurationMs: 850,
    defaultDirection: 'up',
    defaultDistancePx: 8,
    defaultEasing: 'cinema-expo',
    overlayKind: 'number-counter-roll',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const nudge = Math.round(6 * ctx.intensity);
      return {
        inactive: { opacity: 1, y: 0, scale: 1 },
        active: {
          opacity: 1,
          y: [nudge, 0],
          scale: [0.985, 1],
          transition: {
            duration: Math.min(ctx.durationSec, 0.48),
            delay: ctx.delaySec,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      };
    },
  },
};
